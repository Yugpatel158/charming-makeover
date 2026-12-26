import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import { Icon } from "../components/Icons.jsx";
import { Field, Honeypot, PageHero } from "../components/ui.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { api } from "../lib/api.js";

const EMPTY = { name: "", phone: "", email: "", subject: "", message: "", website: "" };

export default function Contact() {
  usePageMeta("Contact", "Contact Charming Makeover: call, WhatsApp or message us for bridal and party makeup in Ahmedabad and Himmatnagar.");
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErrors({});
    setStatus({ state: "sending", message: "" });
    try {
      await api.post("/contact", form);
      setForm(EMPTY);
      setStatus({ state: "done", message: "" });
    } catch (err) {
      setErrors(err.fields || {});
      setStatus({ state: "error", message: err.message });
    }
  };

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
                    {site.areas.join(" · ")}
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
                  <h3>Message sent</h3>
                  <p>Thank you for reaching out. We'll get back to you soon.</p>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus({ state: "idle", message: "" })}>
                    Send another
                  </button>
                </div>
              ) : (
                <form className="card-form" onSubmit={submit} noValidate>
                  <h3>Write to us</h3>
                  <Field label="Your name" name="name" value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" required />
                  <div className="field-row">
                    <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={set("phone")} error={errors.phone} autoComplete="tel" />
                    <Field label="Email" name="email" type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                  </div>
                  <Field label="Subject" name="subject" value={form.subject} onChange={set("subject")} error={errors.subject} />
                  <Field as="textarea" rows={5} label="Your message" name="message" value={form.message} onChange={set("message")} error={errors.message} required />
                  <Honeypot value={form.website} onChange={set("website")} />
                  {status.state === "error" && <p className="form-error" role="alert">{status.message}</p>}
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
