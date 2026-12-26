import { Router } from "express";
import crypto from "node:crypto";
import { rules, validate } from "../lib/validate.js";
import { bookings, messages, reviews } from "../lib/store.js";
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
  const booking = await bookings.insert({
    ...data,
    people: data.people ?? 1,
    serviceTitle,
    reference: makeReference(),
    status: "new",
  });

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

const contactSchema = {
  name: rules.text({ required: true, min: 2, max: 80 }),
  phone: rules.phone({ required: false }),
  email: rules.email(),
  subject: rules.text({ max: 120 }),
  message: rules.longText({ required: true, max: 2000 }),
};

router.post("/contact", honeypot, async (req, res) => {
  const { data, errors } = validate(contactSchema, req.body);
  if (errors) return res.status(422).json({ error: "Please check the highlighted fields.", fields: errors });
  if (!data.phone && !data.email) {
    return res.status(422).json({
      error: "Please share a phone number or email so we can reply.",
      fields: { phone: "Phone or email is required", email: "Phone or email is required" },
    });
  }
  await messages.insert({ ...data, read: false });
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
