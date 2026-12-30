import { Router } from "express";
import crypto from "node:crypto";
import { rules, validate } from "../lib/validate.js";
import { bookings, messages, reviews, storage } from "../lib/store.js";
import { buildBookingEmail, buildContactEmail, notify } from "../lib/mailer.js";
import { services, site } from "../data/content.js";
import { honeypot } from "../middleware/errors.js";
import { config } from "../config.js";

const router = Router();

const serviceIds = services.map((s) => s.id);
const locations = ["Ahmedabad", "Himmatnagar", "Other city in Gujarat"];

function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

/**
 * Saves the record and emails the studio at the same time (awaited, so it also
 * works on serverless hosts). The visitor gets a success message when the
 * enquiry reached the inbox or durable storage; otherwise they are asked to
 * call or WhatsApp, so no enquiry is silently lost.
 */
async function saveAndNotify(collection, record, email) {
  const [saved, emailed] = await Promise.all([
    collection.insert(record).then(
      () => true,
      (err) => {
        console.error("[store] save failed:", err.message);
        return false;
      }
    ),
    notify(email),
  ]);
  return emailed || (saved && storage.durable);
}

const deliveryError = () => ({
  error: `Sorry, we couldn't send this right now. Please call or WhatsApp us on ${site.phones[0].display}.`,
});

function makeReference() {
  return `CM-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

/* ───────── Bookings ───────── */

const bookingSchema = {
  name: rules.text({ required: true, min: 2, max: 80 }),
  phone: rules.phone(),
  email: rules.email(),
  service: rules.oneOf(serviceIds),
  date: rules.futureDate({ required: true }),
  time: rules.text({ max: 40 }),
  location: rules.oneOf(locations),
  city: rules.text({ max: 80 }),
  venue: rules.text({ max: 160 }),
  people: rules.int({ min: 1, max: 50 }),
  message: rules.longText({ max: 1500 }),
};

router.post("/bookings", honeypot, async (req, res) => {
  const { data, errors } = validate(bookingSchema, req.body);
  if (errors) return res.status(422).json({ error: "Please check the highlighted fields.", fields: errors });

  if (data.location === "Other city in Gujarat" && !data.city) {
    return res.status(422).json({ error: "Please tell us which city.", fields: { city: "Please enter your city" } });
  }

  const serviceTitle = services.find((s) => s.id === data.service).title;
  const booking = {
    ...data,
    people: data.people ?? 1,
    serviceTitle,
    // The site makes the reference when it opens WhatsApp, so both match
    reference: /^CM-[0-9A-F]{6}$/.test(String(req.body.reference)) ? req.body.reference : makeReference(),
    status: "new",
  };
  if (!(await saveAndNotify(bookings, booking, buildBookingEmail(booking)))) {
    return res.status(502).json(deliveryError());
  }

  const lines = [
    `Hello ${site.name}! ✨`,
    `I've just requested an appointment (Ref: ${booking.reference}).`,
    "",
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Service: ${serviceTitle}`,
    `Date: ${formatDate(booking.date)}${booking.time ? `, ${booking.time}` : ""}`,
    `Location: ${booking.location === "Other city in Gujarat" ? booking.city : booking.location}${booking.venue ? ` (${booking.venue})` : ""}`,
    `People: ${booking.people}`,
  ];
  if (booking.message) lines.push(`Details: ${booking.message}`);

  res.status(201).json({
    ok: true,
    reference: booking.reference,
    whatsappUrl: `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`,
  });
});

/* ───────── Contact messages ───────── */

// Subject dropdown: every service, plus a general option.
export const CONTACT_SUBJECTS = [
  ...services.map((s) => ({ id: s.id, title: s.title })),
  { id: "general", title: "General enquiry" },
];

const contactSchema = {
  name: rules.personName(),
  phone: rules.indianMobile(),
  email: rules.email({ required: true }),
  subject: rules.oneOf(CONTACT_SUBJECTS.map((s) => s.id)),
  message: rules.longText({ max: 1000 }),
};

router.get("/contact/subjects", (req, res) => res.json(CONTACT_SUBJECTS));

router.post("/contact", honeypot, async (req, res) => {
  const { data, errors } = validate(contactSchema, req.body);
  if (errors) return res.status(422).json({ error: "Please check the highlighted fields.", fields: errors });
  const subjectTitle = CONTACT_SUBJECTS.find((s) => s.id === data.subject).title;
  const message = { ...data, subjectTitle, read: false };
  if (!(await saveAndNotify(messages, message, buildContactEmail(message)))) {
    return res.status(502).json(deliveryError());
  }
  res.status(201).json({ ok: true });
});

/* ───────── Reviews ───────── */

const reviewSchema = {
  name: rules.text({ required: true, min: 2, max: 60 }),
  city: rules.text({ max: 60 }),
  service: rules.oneOf(serviceIds, { required: false }),
  rating: rules.int({ required: true, min: 1, max: 5 }),
  message: rules.longText({ required: true, max: 1000 }),
};

// Public: approved reviews only
router.get("/reviews", async (req, res) => {
  const all = await reviews.all();
  const approved = all
    .filter((r) => r.approved)
    .map(({ id, name, city, service, rating, message, createdAt }) => ({
      id,
      name,
      city,
      service: services.find((s) => s.id === service)?.title || "",
      rating,
      message,
      createdAt,
    }));
  const average = approved.length
    ? Math.round((approved.reduce((sum, r) => sum + r.rating, 0) / approved.length) * 10) / 10
    : null;
  res.json({ average, count: approved.length, items: approved });
});

// New reviews wait for admin approval before they appear on the site.
router.post("/reviews", honeypot, async (req, res) => {
  const { data, errors } = validate(reviewSchema, req.body);
  if (errors) return res.status(422).json({ error: "Please check the highlighted fields.", fields: errors });
  await reviews.insert({ ...data, approved: false });
  res.status(201).json({ ok: true });
});

export default router;
