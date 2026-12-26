import { Link } from "react-router-dom";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import { Icon, LogoMark, ServiceIcon } from "../components/Icons.jsx";
import { CtaBand, ErrorState, Loading, Media, SectionHead, Ornament } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import InstagramFeed from "../components/InstagramFeed.jsx";
import HeroArt from "../components/HeroArt.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function Home() {
  usePageMeta(
    null,
    "Charming Makeover: premium bridal, engagement, reception and party makeup artist serving Ahmedabad, Himmatnagar and all of Gujarat."
  );
  const services = useApi("/services?featured=true");
  const gallery = useApi("/gallery?limit=3");

  return (
    <>
      {/* ───── HERO ───── */}
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <LogoMark className="hero-watermark" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <Reveal as="p" className="eyebrow">
              Makeup Artist · Ahmedabad · Himmatnagar
            </Reveal>
            <Reveal as="h1" className="hero-title" delay={0.08}>
              Timeless beauty, <em className="gold-text shimmer">artfully</em> crafted.
            </Reveal>
            <Reveal className="hero-ornament" delay={0.16}>
              <Ornament />
            </Reveal>
            <Reveal className="hero-actions" delay={0.24}>
              <Link to="/book" className="btn btn-gold">
                Book Your Appointment
              </Link>
              <Link to="/gallery" className="btn btn-ghost">
                View Gallery
              </Link>
            </Reveal>
          </div>

          <Reveal className="hero-visual" delay={0.2}>
            <span className="orbit orbit-a" aria-hidden="true" />
            <span className="orbit orbit-b" aria-hidden="true" />
            <Media className="hero-oval" src="/images/hero-spotlight.jpg" alt="Bridal makeup by Charming Makeover" loading="eager">
              <HeroArt />
            </Media>
            <Media className="hero-accent" src="/images/hero-accent.jpg" alt="Gold glitter eye makeup detail" loading="eager" />
            <svg className="hero-spark hs-1" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C12.6 7.2 16.8 11.4 24 12 16.8 12.6 12.6 16.8 12 24 11.4 16.8 7.2 12.6 0 12 7.2 11.4 11.4 7.2 12 0Z" />
            </svg>
            <svg className="hero-spark hs-2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0C12.6 7.2 16.8 11.4 24 12 16.8 12.6 12.6 16.8 12 24 11.4 16.8 7.2 12.6 0 12 7.2 11.4 11.4 7.2 12 0Z" />
            </svg>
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
            <Media className="arch" src="/images/home-about.jpg" alt="Couple portrait with makeup by Charming Makeover" />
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

      {/* ───── GALLERY PREVIEW ───── */}
      <section className="section portfolio">
        <div className="container">
          <div className="section-head split">
            <div>
              <Reveal as="p" className="eyebrow">Gallery</Reveal>
              <Reveal as="h2" className="section-title" delay={0.08}>
                A glimpse of our <em>work</em>
              </Reveal>
            </div>
            <Reveal delay={0.12}>
              <Link to="/gallery" className="btn btn-ghost">
                View Full Gallery
              </Link>
            </Reveal>
          </div>
          {gallery.loading && <Loading />}
          {gallery.error && <ErrorState error={gallery.error} onRetry={gallery.reload} />}
          {gallery.data && (
            <div className="home-gallery">
              {gallery.data.items.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 0.08} className="home-gallery-item">
                  <Link to="/gallery" aria-label={`${p.title}: view gallery`}>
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
