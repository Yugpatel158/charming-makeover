import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { Icon } from "../components/Icons.jsx";
import { CtaBand, Media, Ornament, PageHero, SectionHead } from "../components/ui.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

const VALUES = [
  {
    title: "Listen first",
    text: "Every look starts with a conversation about your outfit, your jewellery, your comfort and the way you want to feel.",
  },
  {
    title: "Enhance, never mask",
    text: "We bring out your natural features, so you look like the most radiant version of yourself, not someone else.",
  },
  {
    title: "Built to last",
    text: "Careful skin prep and long-wear techniques keep your look fresh from the first ritual to the final photograph.",
  },
  {
    title: "Calm on the big day",
    text: "Punctual, organised and unhurried. We bring a calm presence to a busy getting-ready room.",
  },
];

export default function About() {
  usePageMeta(
    "About",
    "Meet Charming Makeover, a bridal and occasion makeup studio serving Ahmedabad, Himmatnagar and all of Gujarat."
  );

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            The story behind <em>Charming</em>
          </>
        }
        subtitle="A makeup studio built on artistry, patience and a love for making people feel beautiful."
      />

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
            <Reveal as="p" className="eyebrow">Our Story</Reveal>
            <Reveal as="h2" className="section-title" delay={0.08}>
              Beauty with a <em>personal</em> touch
            </Reveal>
            <Reveal delay={0.12}>
              <Ornament />
            </Reveal>
            <Reveal as="p" delay={0.16}>
              Charming Makeover began with a simple belief: every bride and every guest deserves to feel confident,
              comfortable and completely themselves. From our base in <strong>Himmatnagar</strong> and{" "}
              <strong>Ahmedabad</strong>, we create bridal and occasion looks for celebrations across Gujarat.
            </Reveal>
            <Reveal as="p" delay={0.2}>
              We blend traditional elegance with a modern, skin-first approach. The result is makeup that looks
              refined in person, beautiful in photographs, and lasts through long days of rituals, dancing and
              emotion.
            </Reveal>
            <Reveal as="p" delay={0.24}>
              Whether you want a soft, dewy glow or a regal traditional look, we plan every detail with you, so that on
              the day you can simply relax and enjoy it.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="container">
          <SectionHead eyebrow="Our Philosophy" title={<>What we <em>believe</em> in</>} />
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <Reveal className="value-card" key={v.title} delay={i * 0.08}>
                <span className="value-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section expect dark-section">
        <svg className="section-curve top" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 H1440 V40 C 1100 130, 760 10, 420 70 C 250 100, 110 90, 0 60 Z" />
        </svg>
        <div className="container expect-grid">
          <div>
            <SectionHead align="left" eyebrow="What to Expect" title={<>An experience, <em>not</em> just makeup</>} />
            <Reveal as="p" className="muted-light">
              From your first message to the last touch of setting spray, you're looked after with care.
            </Reveal>
            <Reveal className="hero-actions">
              <Link to="/services" className="btn btn-gold">Explore Services</Link>
              <Link to="/portfolio" className="btn btn-outline-light">See Our Work</Link>
            </Reveal>
          </div>
          <ul className="expect-list">
            {[
              "A personal consultation to understand your look",
              "Professional, skin-friendly products",
              "Looks tailored to your outfit, jewellery and venue lighting",
              "On-location service at your home, venue or hotel",
              "Makeup and hair for family and guests on request",
              "Service across Ahmedabad, Himmatnagar and all of Gujarat",
            ].map((t, i) => (
              <Reveal as="li" key={t} delay={i * 0.06}>
                <Icon.Check />
                {t}
              </Reveal>
            ))}
          </ul>
        </div>
        <svg className="section-curve bottom" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120 H1440 V60 C 1250 20, 1050 110, 760 70 C 470 30, 260 110, 0 50 Z" />
        </svg>
      </section>

      <CtaBand />
    </>
  );
}
