import { Link } from "react-router-dom";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import { Icon, LogoMark, ServiceIcon } from "../components/Icons.jsx";
import { CtaBand, ErrorState, Loading, Media, SectionHead, Ornament } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import InstagramFeed from "../components/InstagramFeed.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function Home() {
  usePageMeta(
    null,
    "Charming Makeover: premium bridal, engagement, reception and party makeup artist serving Ahmedabad, Himmatnagar and all of Gujarat."
  );
  const services = useApi("/services?featured=true");
  const portfolio = useApi("/portfolio?limit=5");

  return (
    <>
      {/* ───── HERO ───── */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Reveal as="p" className="eyebrow">
              Makeup Artist · Ahmedabad · Himmatnagar
            </Reveal>
            <Reveal as="h1" className="hero-title" delay={0.08}>
              Timeless beauty, <em className="gold-text">artfully</em> crafted.
            </Reveal>
            <Reveal as="p" className="hero-lead" delay={0.16}>
              Bridal, engagement and occasion makeup designed around you, so you look like yourself on your
              most memorable days, only more radiant.
            </Reveal>
            <Reveal className="hero-actions" delay={0.24}>
              <Link to="/book" className="btn btn-gold">
                Book Your Appointment
              </Link>
              <Link to="/portfolio" className="btn btn-ghost">
                View Portfolio
              </Link>
            </Reveal>
            <Reveal className="hero-contacts" delay={0.32}>
              {site.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`}>
                  <Icon.Phone />
                  {p.display}
                </a>
              ))}
            </Reveal>
          </div>

          <Reveal className="hero-visual" delay={0.2}>
            <div className="blob blob-back" aria-hidden="true" />
            <Media className="blob blob-front" src="/images/hero.jpg" alt="Bridal makeup by Charming Makeover" loading="eager" />
            <svg className="hero-goldline" viewBox="0 0 500 600" preserveAspectRatio="none" aria-hidden="true">
              <path d="M120 -10 C 60 120, 170 210, 250 250 C 360 305, 300 420, 380 480 C 430 520, 470 560, 520 600" />
            </svg>
            <div className="hero-badge">
              <span className="badge-top">Serving</span>
              <span className="badge-main">All Gujarat</span>
            </div>
          </Reveal>
        </div>

        <svg className="hero-waves" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
          <path className="w-gray" d="M0 80 C 240 180, 520 20, 820 90 C 1080 150, 1260 60, 1440 110 L1440 220 L0 220Z" />
          <path className="w-gold" d="M0 108 C 250 205, 540 48, 840 118 C 1090 176, 1270 92, 1440 138" />
          <path className="w-ink" d="M0 132 C 260 212, 560 72, 860 142 C 1100 198, 1280 122, 1440 162 L1440 220 L0 220Z" />
          <path className="w-ivory" d="M0 170 C 280 222, 580 114, 880 174 C 1110 214, 1290 162, 1440 190 L1440 220 L0 220Z" />
        </svg>
      </section>

      {/* ───── INTRO ───── */}
      <section className="section about">
        <div className="container about-grid">
          <Reveal className="about-visual">
            <Media className="arch" src="/images/about.jpg" alt="The artist at work" />
            <div className="about-frame" aria-hidden="true" />
            <div className="about-sign">
              <span className="sign-c">Charming</span>
              <span className="sign-m">Makeover</span>
            </div>
          </Reveal>
          <div className="about-copy">
            <Reveal as="p" className="eyebrow">The Artistry</Reveal>
            <Reveal as="h2" className="section-title" delay={0.08}>
              Makeup that celebrates <em>you</em>
            </Reveal>
            <Reveal delay={0.12}>
              <Ornament />
            </Reveal>
            <Reveal as="p" delay={0.16}>
              Charming Makeover is a makeup studio for brides and celebrations across <strong>Ahmedabad</strong>,{" "}
              <strong>Himmatnagar</strong> and the rest of Gujarat. Every look starts with your skin, your features
              and your outfit, and is built up layer by layer until it is polished, photographs beautifully and still
              feels like you.
            </Reveal>
            <Reveal as="ul" className="pillars" delay={0.2}>
              <li>
                <span className="pillar-num">01</span>
                <div>
                  <h3>Skin-first approach</h3>
                  <p>Careful prep for a smooth, long-wearing base that still feels light.</p>
                </div>
              </li>
              <li>
                <span className="pillar-num">02</span>
                <div>
                  <h3>Premium products</h3>
                  <p>Professional, skin-friendly products chosen for your skin type and tone.</p>
                </div>
              </li>
              <li>
                <span className="pillar-num">03</span>
                <div>
                  <h3>On-location service</h3>
                  <p>We come to your home, venue or hotel across Gujarat.</p>
                </div>
              </li>
            </Reveal>
            <Reveal delay={0.24}>
              <Link to="/about" className="text-link">
                Our story <Icon.Arrow />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───── SERVICES PREVIEW ───── */}
      <section className="section services dark-section below-paper">
        <svg className="section-curve top" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 H1440 V40 C 1100 130, 760 10, 420 70 C 250 100, 110 90, 0 60 Z" />
        </svg>
        <div className="container">
          <SectionHead eyebrow="Our Services" title={<>Looks for every <em>celebration</em></>} />
          {services.loading && <Loading />}
          {services.error && <ErrorState error={services.error} onRetry={services.reload} />}
          {services.data && (
            <div className="service-grid">
              {services.data.map((s, i) => (
                <Reveal as="article" className="service-card" key={s.id} delay={i * 0.08}>
                  <div className="service-icon">
                    <ServiceIcon name={s.icon} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.short}</p>
                  <Link to={`/services#${s.id}`} className="service-link">
                    Discover <Icon.Arrow />
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
          <Reveal className="center-actions">
            <Link to="/services" className="btn btn-outline-light">
              All Services
            </Link>
          </Reveal>
        </div>
        <svg className="section-curve bottom" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120 H1440 V60 C 1250 20, 1050 110, 760 70 C 470 30, 260 110, 0 50 Z" />
        </svg>
      </section>

      {/* ───── PROCESS ───── */}
      <section className="section process">
        <div className="container">
          <SectionHead eyebrow="The Bridal Journey" title={<>From first hello to <em>forever</em> photos</>} />
          <div className="process-wrap">
            <svg className="process-line" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 60 C 160 -10, 250 130, 500 60 C 750 -10, 840 130, 1000 60" />
            </svg>
            <ol className="process-steps">
              {[
                ["I", "Consultation", "Tell us about your outfit, jewellery, venue and the look you love. A call or a WhatsApp message is all it takes."],
                ["II", "Look Design", "We plan your skin prep, shades and hairstyle, with a trial on request, so nothing is left to chance."],
                ["III", "Your Big Day", "We arrive on time with a complete professional kit and create your look, ready for the camera and the celebration."],
              ].map(([n, t, d], i) => (
                <Reveal as="li" key={n} delay={i * 0.1}>
                  <span className="step-dot">{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="center-actions">
            <Link to="/bridal" className="btn btn-ghost">
              Explore Bridal Packages
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───── PORTFOLIO PREVIEW ───── */}
      <section className="section portfolio">
        <div className="container">
          <div className="section-head split">
            <div>
              <Reveal as="p" className="eyebrow">Portfolio</Reveal>
              <Reveal as="h2" className="section-title" delay={0.08}>
                A glimpse of our <em>work</em>
              </Reveal>
            </div>
            <Reveal delay={0.12}>
              <Link to="/portfolio" className="btn btn-ghost">
                View Full Portfolio
              </Link>
            </Reveal>
          </div>
          {portfolio.loading && <Loading />}
          {portfolio.error && <ErrorState error={portfolio.error} onRetry={portfolio.reload} />}
          {portfolio.data && (
            <div className="home-gallery">
              {portfolio.data.items.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.08} className="home-gallery-item">
                  <Link to="/portfolio" aria-label={`${p.title}: view portfolio`}>
                    <Media className="g-item" src={p.src} alt={p.title}>
                      <figcaption>{p.title}</figcaption>
                    </Media>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ───── LOCATIONS ───── */}
      <section className="section locations">
        <div className="container">
          <SectionHead eyebrow="Where We Work" title={<>Rooted in Gujarat, <em>wherever</em> you celebrate</>} />
          <div className="loc-grid">
            {[
              ["Ahmedabad", "Bridal and party makeup at your home, venue or hotel anywhere in the city."],
              ["Himmatnagar", "Our home in Sabarkantha, for brides and celebrations across the region.", true],
              ["All of Gujarat", "Destination weddings and events: we travel to your city."],
            ].map(([t, d, featured], i) => (
              <Reveal className={`loc-card ${featured ? "featured" : ""}`} key={t} delay={i * 0.1}>
                <Icon.Pin className="loc-icon" />
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───── INSTAGRAM ───── */}
      <section className="insta-band">
        <div className="container insta-inner">
          <LogoMark className="insta-mark" />
          <Reveal>
            <p className="eyebrow">Follow the Artistry</p>
            <h2 className="section-title">
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                {site.instagram.handle}
              </a>
            </h2>
            <p>New looks, behind-the-scenes and bridal stories, every week on Instagram.</p>
          </Reveal>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            <Icon.Instagram className="btn-icon" /> Follow on Instagram
          </a>
        </div>
        <div className="container">
          <InstagramFeed limit={6} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
