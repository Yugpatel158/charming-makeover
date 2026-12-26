import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import { LogoMark, Icon } from "./Icons.jsx";

/* Image with an elegant brand fallback until real photos are added */
export function Media({ src, alt = "", className = "", children, loading = "lazy", onMissing, ...rest }) {
  const [missing, setMissing] = useState(!src);
  useEffect(() => setMissing(!src), [src]);
  const handleError = () => {
    setMissing(true);
    onMissing?.();
  };
  return (
    <figure className={`media ${missing ? "is-missing" : ""} ${className}`} {...rest}>
      {!missing && <img src={src} alt={alt} loading={loading} onError={handleError} />}
      <div className="media-fallback" aria-hidden="true">
        <LogoMark />
      </div>
      {children}
    </figure>
  );
}

export function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span />
      <i />
      <span />
    </div>
  );
}

export function SectionHead({ eyebrow, title, align = "center", children, ornament = true }) {
  return (
    <div className={`section-head ${align}`}>
      {eyebrow && <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>}
      <Reveal as="h2" className="section-title" delay={0.08}>{title}</Reveal>
      {ornament && (
        <Reveal delay={0.14}>
          <Ornament />
        </Reveal>
      )}
      {children && <Reveal delay={0.18} className="section-intro">{children}</Reveal>}
    </div>
  );
}

/* Dark page banner used on every inner page */
export function PageHero({ eyebrow, title, subtitle, crumb }) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <LogoMark className="page-hero-emblem" />
      <svg className="page-hero-line" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 90 C 240 20, 420 260, 700 210 C 980 160, 1100 30, 1460 120" />
      </svg>
      <div className="container page-hero-inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">✦</span>
          <span aria-current="page">{crumb || eyebrow}</span>
        </nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-hero-title">{title}</h1>
        {subtitle && <p className="page-hero-sub">{subtitle}</p>}
      </div>
      <svg className="page-hero-waves" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <path className="w-gray" d="M0 60 C 260 130, 560 10, 860 70 C 1100 118, 1280 50, 1440 90 L1440 140 L0 140Z" />
        <path className="w-gold" d="M0 82 C 260 150, 560 32, 860 92 C 1100 138, 1280 72, 1440 110" />
        <path className="w-ivory" d="M0 100 C 280 150, 580 50, 880 104 C 1110 146, 1290 92, 1440 120 L1440 140 L0 140Z" />
      </svg>
    </section>
  );
}

/* Call-to-action band used at the bottom of pages */
export function CtaBand({
  title = (
    <>
      Ready for your <em>charming</em> look?
    </>
  ),
  text = "Tell us your date and we'll take care of the rest.",
}) {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <Reveal className="cta-copy">
          <h2 className="section-title">{title}</h2>
          <p>{text}</p>
        </Reveal>
        <Reveal className="cta-actions" delay={0.1}>
          <Link to="/book" className="btn btn-gold">
            Book Appointment
          </Link>
          <a href="tel:+916355836461" className="btn btn-outline-light">
            <Icon.Phone className="btn-icon" /> Call Now
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Loading({ label = "Loading…" }) {
  return (
    <div className="status" role="status">
      <LogoMark className="status-mark spin" />
      <p>{label}</p>
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="status status-error" role="alert">
      <p>{error?.message || "Something went wrong."}</p>
      {onRetry && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function Stars({ value = 5, size = 16 }) {
  return (
    <span className="stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon.Star key={n} filled={n <= Math.round(value)} width={size} height={size} />
      ))}
    </span>
  );
}

/* Form field with floating label + error message */
export function Field({ label, name, error, hint, valid = false, prefix, as = "input", children, floating = true, className = "", ...props }) {
  const id = `f-${name}`;
  const Tag = as;
  const control =
    as === "select" ? (
      <select id={id} name={name} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined} {...props}>
        {children}
      </select>
    ) : (
      <Tag
        id={id}
        name={name}
        placeholder=" "
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        {...props}
      />
    );
  return (
    <div className={`field ${error ? "has-error" : valid ? "is-valid" : ""} ${prefix ? "has-prefix" : ""} ${className}`}>
      {control}
      <label htmlFor={id} className={!floating || prefix || as === "select" || props.type === "date" ? "is-up" : ""}>
        {label}
      </label>
      {prefix && (
        <span className="field-prefix" aria-hidden="true">
          {prefix}
        </span>
      )}
      {error ? (
        <span className="field-error" id={`${id}-err`} role="alert">
          {error}
        </span>
      ) : (
        hint && (
          <span className="field-hint" id={`${id}-hint`}>
            {hint}
          </span>
        )
      )}
    </div>
  );
}

/* Hidden anti-spam field */
export function Honeypot({ value, onChange }) {
  return (
    <div className="hp" aria-hidden="true">
      <label htmlFor="f-website">Website</label>
      <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={onChange} />
    </div>
  );
}

/**
 * Shown when the server couldn't deliver a form (email not configured or down).
 * The enquiry is already written out, so the visitor sends it straight to the
 * studio inbox from their own email app, or on WhatsApp, in one tap.
 */
export function DirectSend({ email, whatsapp, subject, body, onBack }) {
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`;
  return (
    <div className="direct-send" role="alert">
      <p className="direct-send-title">Almost there: send it in one tap</p>
      <p className="direct-send-text">
        Our online form couldn't deliver this just now. Your enquiry is ready; send it straight to{" "}
        <strong>{email}</strong> or on WhatsApp.
      </p>
      <div className="direct-send-actions">
        <a className="btn btn-gold btn-block" href={mailto}>
          <Icon.Mail /> Send by Email
        </a>
        <a className="btn btn-ghost btn-block" href={wa} target="_blank" rel="noopener noreferrer">
          <Icon.WhatsApp /> Send on WhatsApp
        </a>
      </div>
      {onBack && (
        <button type="button" className="direct-send-back" onClick={onBack}>
          Edit details
        </button>
      )}
    </div>
  );
}
