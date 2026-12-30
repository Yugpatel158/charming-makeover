import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import { Icon } from "../components/Icons.jsx";
import { Field, Honeypot, PageHero } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { api } from "../lib/api.js";
import { openWhatsApp } from "../lib/whatsapp.js";
import { validateAll, validators } from "../lib/validators.js";

const EMPTY = { name: "", phone: "", email: "", subject: "", message: "", website: "" };
const MESSAGE_MAX = 1000;
const FIELD_ORDER = ["name", "phone", "email", "subject", "message"];

// Every field is required except the message.
const SCHEMA = {
  name: validators.name,
  phone: validators.mobile10,
  email: validators.email,
  subject: validators.required("a subject"),
  message: validators.maxLength(MESSAGE_MAX),
};

/**
 * The +91 is fixed, so the box takes only the 10-digit number. Pasted numbers
 * such as "+91 98765 43210" or "098765 43210" are trimmed to the 10 digits.
 */
function toTenDigits(raw) {
  let d = raw.replace(/\D/g, "");
  if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
  else if (d.length > 10 && d.startsWith("0")) d = d.slice(1);
  return d.slice(0, 10);
}

export default function Contact() {
  usePageMeta("Contact", "Contact Charming Makeover: call, WhatsApp or message us for bridal and party makeup in Ahmedabad and Himmatnagar.");
  const subjects = useApi("/contact/subjects");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });

  // Clear the "fix the highlighted fields" notice once every field is valid
  useEffect(() => {
    if (status.state === "invalid" && !Object.values(errors).some(Boolean)) setStatus({ state: "idle", message: "" });
  }, [errors, status.state]);

  const check = (name, value) => (SCHEMA[name] ? SCHEMA[name](value) : "");

  const set = (name) => (e) => {
    let value = e.target.value;
    if (name === "phone") value = toTenDigits(value);
    setForm((f) => ({ ...f, [name]: value }));
    // Once a field has been visited, re-check it as the visitor types
    if (touched[name]) setErrors((er) => ({ ...er, [name]: check(name, value) }));
  };

  const blur = (name) => () => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((er) => ({ ...er, [name]: check(name, form[name]) }));
  };

  // Shows a check mark once a visited field is valid
  const isValid = (name) => touched[name] && !errors[name] && String(form[name]).trim() !== "";

  const submit = (e) => {
    e.preventDefault();
    const found = validateAll(SCHEMA, form);
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ state: "invalid", message: "Please fix the highlighted fields." });
      const first = FIELD_ORDER.find((f) => found[f]);
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (form.website) return setStatus({ state: "done", message: "" }); // spam bot filled the hidden field

    // Open WhatsApp straight away with the enquiry written to the studio, so
    // the visitor only taps Send. Nothing waits on the server.
    const lines = [
      `Hello ${site.name}! ✨`,
      `New enquiry: ${subjectTitle}`,
      "",
      `Name: ${form.name.trim()}`,
      `Mobile: +91 ${form.phone}`,
      `Email: ${form.email.trim()}`,
    ];
    if (form.message.trim()) lines.push("", `Message: ${form.message.trim()}`);
    const text = lines.join("\n");
    const whatsappUrl = openWhatsApp(text);

    // Keep a copy on the server for the admin page (and email, when set up).
    api.post("/contact", { ...form, phone: `+91${form.phone}` }, { keepalive: true }).catch(() => {});

    setForm(EMPTY);
    setTouched({});
    setErrors({});
    setStatus({ state: "done", message: "", whatsappUrl });
  };

  const subjectTitle = subjects.data?.find((s) => s.id === form.subject)?.title || "General enquiry";

  // "Ahmedabad ✦ Himmatnagar" on one line, "& all of Gujarat" beneath it
  const cities = site.areas.filter((a) => !/gujarat/i.test(a));
  const region = site.areas.find((a) => /gujarat/i.test(a));

  const cards = [
    ...site.phones.map((p) => ({ icon: <Icon.Phone />, label: p.label, value: p.display, href: `tel:${p.tel}` })),
    {
      icon: <Icon.WhatsApp />,
      label: "WhatsApp",
      value: "Chat with us",
      href: `https://wa.me/${site.whatsapp}`,
      external: true,
    },
    { icon: <Icon.Instagram />, label: "Instagram", value: site.instagram.handle, href: site.instagram.url, external: true },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's <em>talk</em> beauty
          </>
        }
        subtitle="Questions, collaborations or just saying hello. We'd love to hear from you."
      />

      <section className="section contact">
        <div className="container">
          <div className="contact-cards">
            {cards.map((c, i) => (
              <Reveal key={c.label + c.value} delay={i * 0.06}>
                <a className="contact-card" href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="contact-card-icon">{c.icon}</span>
                  <span className="contact-card-label">{c.label}</span>
                  <span className="contact-card-value">{c.value}</span>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <Reveal as="p" className="eyebrow">Send a Message</Reveal>
              <Reveal as="h2" className="section-title" delay={0.06}>
                We usually reply <em>quickly</em>
              </Reveal>
              <Reveal as="p" className="muted" delay={0.1}>
                For bookings, the fastest way is our{" "}
                <Link to="/book" className="inline-link">
                  appointment form
                </Link>{" "}
                or a WhatsApp message. For anything else, write to us here.
              </Reveal>
              <Reveal as="ul" className="info-list" delay={0.14}>
                <li>
                  <Icon.Pin />
                  <div>
                    <span>Serving</span>
                    <strong className="info-main">
                      {cities.map((c, i) => (
                        <Fragment key={c}>
                          {i > 0 && <i className="info-sep" aria-hidden="true">✦</i>}
                          {c}
                        </Fragment>
                      ))}
                    </strong>
                    {region && <em className="info-sub">&amp; {region.replace(/^All /, "all ")}</em>}
                  </div>
                </li>
                <li>
                  <Icon.Clock />
                  <div>
                    <span>Hours</span>
                    {site.hours}
                  </div>
                </li>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              {status.state === "done" ? (
                <div className="form-success">
                  <Icon.Check />
                  <h3>Almost done</h3>
                  <p>
                    We've opened WhatsApp with your message to us. Just tap <strong>Send</strong> and we'll get back to
                    you soon.
                  </p>
                  <div className="done-actions">
                    {status.whatsappUrl && (
                      <a href={status.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-sm">
                        <Icon.WhatsApp className="btn-icon" /> Open WhatsApp
                      </a>
                    )}
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus({ state: "idle", message: "" })}>
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form className="card-form contact-form" onSubmit={submit} noValidate>
                  <h3>Write to us</h3>
                  <p className="form-note">Fields marked * are required.</p>
                  <Field
                    label="Full name *"
                    name="name"
                    value={form.name}
                    onChange={set("name")}
                    onBlur={blur("name")}
                    error={errors.name}
                    valid={isValid("name")}
                    autoComplete="name"
                    maxLength={60}
                    required
                  />
                  <div className="field-row">
                    <Field
                      label="Mobile number *"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      prefix="+91"
                      value={form.phone}
                      onChange={set("phone")}
                      onBlur={blur("phone")}
                      error={errors.phone}
                      valid={isValid("phone")}
                      autoComplete="tel-national"
                      pattern="[6-9][0-9]{9}"
                      required
                    />
                    <Field
                      label="Email address *"
                      name="email"
                      type="email"
                      inputMode="email"
                      value={form.email}
                      onChange={set("email")}
                      onBlur={blur("email")}
                      error={errors.email}
                      valid={isValid("email")}
                      autoComplete="email"
                      maxLength={160}
                      required
                    />
                  </div>
                  <Field
                    as="select"
                    label="Subject *"
                    name="subject"
                    className="field-select"
                    value={form.subject}
                    onChange={(e) => {
                      set("subject")(e);
                      setTouched((t) => ({ ...t, subject: true }));
                      setErrors((er) => ({ ...er, subject: check("subject", e.target.value) }));
                    }}
                    onBlur={blur("subject")}
                    error={errors.subject}
                    valid={isValid("subject")}
                    required
                  >
                    <option value="" disabled>
                      {subjects.loading ? "Loading services…" : "Choose a service"}
                    </option>
                    {subjects.data?.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </Field>
                  <Field
                    as="textarea"
                    rows={5}
                    label="Your message (optional)"
                    name="message"
                    className="field-textarea"
                    value={form.message}
                    onChange={set("message")}
                    onBlur={blur("message")}
                    error={errors.message}
                    maxLength={MESSAGE_MAX}
                  />
                  <Honeypot value={form.website} onChange={set("website")} />
                  {(status.state === "error" || status.state === "invalid") && (
                    <p className="form-error" role="alert">
                      {status.message}
                    </p>
                  )}
                  <button type="submit" className="btn btn-gold btn-block" disabled={status.state === "sending"}>
                    {status.state === "sending" ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
