import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import { Icon, LogoMark } from "../components/Icons.jsx";
import { ErrorState, Field, Honeypot, Loading, PageHero } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { api } from "../lib/api.js";
import { sendDirect } from "../lib/directMail.js";
import { scrollToTarget } from "../lib/smoothScroll.js";

const LOCATIONS = ["Ahmedabad", "Himmatnagar", "Other city in Gujarat"];
const TIMES = ["Early morning (before 8 AM)", "Morning (8 – 11 AM)", "Afternoon (11 AM – 3 PM)", "Evening (after 3 PM)", "Not sure yet"];

/** Booking reference in the same style as the server's, e.g. CM-3FA9C1. */
function makeReference() {
  const bytes = crypto.getRandomValues(new Uint8Array(3));
  return `CM-${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}

function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

export default function Book() {
  usePageMeta("Book Appointment", "Book your bridal, engagement or party makeup appointment with Charming Makeover in Ahmedabad, Himmatnagar or anywhere in Gujarat.");
  const [params] = useSearchParams();
  const services = useApi("/services");
  const packages = useApi("/packages");

  const packageName = useMemo(() => {
    const id = params.get("package");
    return packages.data?.packages.find((p) => p.id === id)?.name || "";
  }, [packages.data, params]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: params.get("service") || "bridal",
    date: "",
    time: "",
    location: "Ahmedabad",
    city: "",
    venue: "",
    people: 1,
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const [result, setResult] = useState(null);

  // Pre-fill message when coming from a bridal package
  useEffect(() => {
    if (packageName) {
      setForm((f) => (f.message ? f : { ...f, message: `I'm interested in the ${packageName} package.` }));
    }
  }, [packageName]);

  // Fall back to the first service if the URL named one that doesn't exist
  useEffect(() => {
    if (services.data && !services.data.some((s) => s.id === form.service)) {
      setForm((f) => ({ ...f, service: services.data[0]?.id || "" }));
    }
  }, [services.data, form.service]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErrors({});
    setStatus({ state: "sending", message: "" });
    try {
      const payload = { ...form, people: form.people === "" ? undefined : Number(form.people) };
      const data = await api.post("/bookings", payload);
      setResult(data);
      setStatus({ state: "done", message: "" });
      scrollToTarget(0);
    } catch (err) {
      setErrors(err.fields || {});
      if (err.status !== 502 && err.status !== 0) return setStatus({ state: "error", message: err.message });
      // The server couldn't deliver it (email down, or offline): send it straight to the studio inbox.
      const reference = makeReference();
      const sent = form.website // spam bot filled the hidden field
        ? true
        : await sendDirect({
            subject: `New booking ${reference}: ${serviceTitle} on ${formatDate(form.date)} | ${form.name.trim()}`,
            replyTo: form.email.trim(),
            fields: { Reference: reference, ...details },
          });
      if (!sent) {
        return setStatus({ state: "error", message: `Sorry, we couldn't send this right now. Please call or WhatsApp us on ${site.phones[0].display}.` });
      }
      const text = [`Hello ${site.name}! ✨`, `I've just requested an appointment (Ref: ${reference}).`, "", ...detailLines].join("\n");
      setResult({ ok: true, reference, whatsappUrl: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` });
      setStatus({ state: "done", message: "" });
      scrollToTarget(0);
    }
  };

  const serviceTitle = services.data?.find((s) => s.id === form.service)?.title || form.service;
  const place = form.location === LOCATIONS[2] ? form.city.trim() || "Other city in Gujarat" : form.location;
  // Booking details for the backup email and WhatsApp message (used when the server can't send)
  const details = {
    Name: form.name,
    Phone: form.phone,
    Email: form.email,
    Service: serviceTitle,
    Date: `${formatDate(form.date)}${form.time ? `, ${form.time}` : ""}`,
    Location: `${place}${form.venue.trim() ? ` (${form.venue.trim()})` : ""}`,
    People: form.people,
    Details: form.message,
  };
  const detailLines = Object.entries(details)
    .filter(([label, v]) => label !== "Email" && String(v ?? "").trim() !== "")
    .map(([label, v]) => `${label}: ${String(v).trim()}`);

  if (status.state === "done" && result) {
    return (
      <>
        <PageHero eyebrow="Book Appointment" title={<>Request <em>received</em></>} />
        <section className="section booking-done">
          <div className="container">
            <Reveal className="done-card">
              <LogoMark className="done-mark" />
              <h2 className="section-title">
                Thank you, <em>{form.name.split(" ")[0]}</em>
              </h2>
              <p>
                Your appointment request has been received. Your reference number is <strong>{result.reference}</strong>.
              </p>
              <p className="muted">
                For the fastest confirmation, send your details to us on WhatsApp. They're already written for you.
              </p>
              <div className="done-actions">
                {result.whatsappUrl && (
                  <a href={result.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                    <Icon.WhatsApp className="btn-icon" /> Send on WhatsApp
                  </a>
                )}
                <Link to="/" className="btn btn-ghost">
                  Back to Home
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Book Appointment"
        title={
          <>
            Reserve your <em>date</em>
          </>
        }
        subtitle="Share a few details and we'll confirm availability and next steps with you."
      />

      <section className="section book-page">
        <div className="container book-page-grid">
          <aside className="book-aside">
            <Reveal className="book-aside-card">
              <h3>How it works</h3>
              <ol className="mini-steps">
                <li>
                  <span>1</span>Send your request with your event details.
                </li>
                <li>
                  <span>2</span>We confirm availability on call or WhatsApp.
                </li>
                <li>
                  <span>3</span>Your date is reserved and we plan your look together.
                </li>
              </ol>
            </Reveal>
            <Reveal className="book-aside-card dark" delay={0.08}>
              <h3>Prefer to talk?</h3>
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="aside-phone">
                  <Icon.Phone /> {p.display}
                </a>
              ))}
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="aside-phone">
                <Icon.WhatsApp /> WhatsApp us
              </a>
            </Reveal>
          </aside>

          <Reveal delay={0.06}>
            {services.loading && <Loading />}
            {services.error && <ErrorState error={services.error} onRetry={services.reload} />}
            {services.data && (
              <form className="card-form book-form" onSubmit={submit} noValidate>
                <div className="form-head">
                  <LogoMark className="form-mark" />
                  <div>
                    <h3>Appointment Request</h3>
                    <p className="form-note">Fields marked * are required.</p>
                  </div>
                </div>

                <fieldset>
                  <legend>Your details</legend>
                  <Field label="Full name *" name="name" value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" required />
                  <div className="field-row">
                    <Field label="Phone number *" name="phone" type="tel" inputMode="tel" value={form.phone} onChange={set("phone")} error={errors.phone} autoComplete="tel" required />
                    <Field label="Email (optional)" name="email" type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                  </div>
                </fieldset>

                <fieldset>
                  <legend>Your event</legend>
                  <Field as="select" label="Service *" name="service" value={form.service} onChange={set("service")} error={errors.service}>
                    {services.data.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </Field>
                  <div className="field-row">
                    <Field label="Event date *" name="date" type="date" min={todayISO()} value={form.date} onChange={set("date")} error={errors.date} required />
                    <Field as="select" label="Preferred time" name="time" value={form.time} onChange={set("time")} error={errors.time}>
                      <option value="">Select (optional)</option>
                      {TIMES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </Field>
                  </div>
                  <div className="field-row">
                    <Field as="select" label="Location *" name="location" value={form.location} onChange={set("location")} error={errors.location}>
                      {LOCATIONS.map((l) => (
                        <option key={l}>{l}</option>
                      ))}
                    </Field>
                    <Field label="Number of people" name="people" type="number" min={1} max={50} value={form.people} onChange={set("people")} error={errors.people} floating={false} />
                  </div>
                  {form.location === "Other city in Gujarat" && (
                    <Field label="Which city? *" name="city" value={form.city} onChange={set("city")} error={errors.city} />
                  )}
                  <Field label="Venue / address (optional)" name="venue" value={form.venue} onChange={set("venue")} error={errors.venue} />
                  <Field
                    as="textarea"
                    rows={4}
                    label="Tell us about your look, outfit or anything else"
                    name="message"
                    value={form.message}
                    onChange={set("message")}
                    error={errors.message}
                  />
                </fieldset>

                <Honeypot value={form.website} onChange={set("website")} />
                {status.state === "error" && <p className="form-error" role="alert">{status.message}</p>}
                <button type="submit" className="btn btn-gold btn-block" disabled={status.state === "sending"}>
                  {status.state === "sending" ? "Sending…" : "Request Appointment"}
                </button>
                <p className="form-fine">
                  By submitting, you agree to be contacted about your booking. See our{" "}
                  <Link to="/privacy" className="inline-link">
                    privacy policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
