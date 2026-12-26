import { useState } from "react";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import { Icon } from "../components/Icons.jsx";
import { CtaBand, ErrorState, Field, Honeypot, Loading, PageHero, SectionHead, Stars } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { api } from "../lib/api.js";

const EMPTY = { name: "", city: "", service: "", rating: 5, message: "", website: "" };

function RatingInput({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="rating-input" role="radiogroup" aria-label="Your rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          type="button"
          key={n}
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          className={(hover || value) >= n ? "on" : ""}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(n)}
        >
          <Icon.Star filled={(hover || value) >= n} />
        </button>
      ))}
    </div>
  );
}

function ReviewForm({ services }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", message: "" });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: "sending", message: "" });
    setErrors({});
    try {
      await api.post("/reviews", { ...form, service: form.service || undefined });
      setForm(EMPTY);
      setStatus({ state: "done", message: "Thank you! Your review will appear here once it has been approved." });
    } catch (err) {
      setErrors(err.fields || {});
      setStatus({ state: "error", message: err.message });
    }
  };

  if (status.state === "done") {
    return (
      <div className="form-success">
        <Icon.Check />
        <h3>Thank you for your kind words</h3>
        <p>{status.message}</p>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus({ state: "idle", message: "" })}>
          Write another
        </button>
      </div>
    );
  }

  return (
    <form className="card-form" onSubmit={submit} noValidate>
      <h3>Share your experience</h3>
      <p className="form-note">Were you a Charming Makeover bride or client? We'd love to hear from you.</p>
      <div className="rating-row">
        <span>Your rating</span>
        <RatingInput value={form.rating} onChange={(n) => setForm((f) => ({ ...f, rating: n }))} />
      </div>
      <div className="field-row">
        <Field label="Your name" name="name" value={form.name} onChange={set("name")} error={errors.name} required />
        <Field label="City" name="city" value={form.city} onChange={set("city")} error={errors.city} />
      </div>
      <Field as="select" label="Service" name="service" value={form.service} onChange={set("service")} error={errors.service}>
        <option value="">Select a service (optional)</option>
        {services?.map((s) => (
          <option key={s.id} value={s.id}>
            {s.title}
          </option>
        ))}
      </Field>
      <Field as="textarea" rows={4} label="Your review" name="message" value={form.message} onChange={set("message")} error={errors.message} required />
      <Honeypot value={form.website} onChange={set("website")} />
      {status.state === "error" && <p className="form-error" role="alert">{status.message}</p>}
      <button type="submit" className="btn btn-gold btn-block" disabled={status.state === "sending"}>
        {status.state === "sending" ? "Sending…" : "Submit Review"}
      </button>
    </form>
  );
}

export default function Reviews() {
  usePageMeta("Reviews", "Reviews from Charming Makeover brides and clients in Ahmedabad, Himmatnagar and Gujarat.");
  const reviews = useApi("/reviews", { cacheable: false });
  const services = useApi("/services");

  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title={
          <>
            Kind words from our <em>brides</em>
          </>
        }
        subtitle="Nothing means more to us than the trust of our brides and their families."
      />

      <section className="section reviews-page">
        <div className="container">
          {reviews.loading && <Loading label="Loading reviews…" />}
          {reviews.error && <ErrorState error={reviews.error} onRetry={reviews.reload} />}
          {reviews.data && reviews.data.count > 0 && (
            <>
              <Reveal className="rating-summary">
                <span className="rating-big">{reviews.data.average}</span>
                <div>
                  <Stars value={reviews.data.average} size={22} />
                  <p>
                    Based on {reviews.data.count} review{reviews.data.count > 1 ? "s" : ""}
                  </p>
                </div>
              </Reveal>
              <div className="review-grid">
                {reviews.data.items.map((r, i) => (
                  <Reveal as="blockquote" className="review" key={r.id} delay={(i % 3) * 0.08}>
                    <Stars value={r.rating} />
                    <p>“{r.message}”</p>
                    <cite>
                      {r.name}
                      {r.city && ` · ${r.city}`}
                      {r.service && <span>{r.service}</span>}
                    </cite>
                  </Reveal>
                ))}
              </div>
            </>
          )}
          {reviews.data && reviews.data.count === 0 && (
            <Reveal className="reviews-empty">
              <Icon.Star />
              <h2 className="section-title">
                Reviews are <em>coming soon</em>
              </h2>
              <p>
                Be the first to share your experience below, or see our brides' stories on{" "}
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
                .
              </p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="section review-form-section">
        <div className="container review-form-grid">
          <div>
            <SectionHead align="left" eyebrow="Your Story" title={<>Tell us about your <em>day</em></>} />
            <Reveal as="p" className="muted">
              Your feedback helps other brides choose with confidence. Every review is read personally and published
              after approval.
            </Reveal>
          </div>
          <Reveal>
            <ReviewForm services={services.data} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
