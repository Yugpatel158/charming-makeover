import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { Icon, LogoMark } from "../components/Icons.jsx";
import { CtaBand, ErrorState, Loading, PageHero, SectionHead } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

const TIMELINE = [
  { when: "As early as possible", title: "Reserve your date", text: "Wedding season dates fill fast. Share your date and venue to check availability." },
  { when: "4–8 weeks before", title: "Consultation & trial", text: "Discuss your outfits and jewellery, and book a trial on request to finalise the look." },
  { when: "2–4 weeks before", title: "Skin preparation", text: "Follow a gentle, consistent routine. Avoid new facials or treatments close to the day." },
  { when: "The week before", title: "Final details", text: "Confirm timings, the getting-ready location and the number of people for makeup." },
  { when: "Wedding day", title: "Your look comes to life", text: "We arrive on time and create your bridal look, so you can relax and enjoy every moment." },
];

const TIPS = [
  "Drink plenty of water and get good sleep in the weeks before your wedding.",
  "Keep your skincare simple: cleanse, moisturise and wear sunscreen.",
  "Avoid waxing, threading or facials in the last 2–3 days.",
  "Arrive with clean, moisturised skin and freshly washed, fully dried hair.",
  "Wear a front-opening shirt while getting ready, so your look stays perfect.",
  "Share photos of your outfit and jewellery with us in advance.",
];

export default function Bridal() {
  usePageMeta(
    "Bridal Makeup",
    "Bridal makeup packages in Ahmedabad and Himmatnagar: Classic, HD and Airbrush bridal looks with hairstyling and draping."
  );
  const { data, loading, error, reload } = useApi("/packages");

  return (
    <>
      <PageHero
        eyebrow="Bridal"
        title={
          <>
            Your bridal look, <em>perfected</em>
          </>
        }
        subtitle="Timeless, long-wearing and completely you. Bridal makeup crafted for the most photographed day of your life."
      />

      <section className="section packages">
        <div className="container">
          <SectionHead eyebrow="Bridal Packages" title={<>Choose your <em>signature</em> look</>}>
            Every package is tailored to you. Prices depend on the look, location and date, so contact us for a
            personalised quote.
          </SectionHead>

          {loading && <Loading label="Loading packages…" />}
          {error && <ErrorState error={error} onRetry={reload} />}
          {data && (
            <>
              <div className="package-grid">
                {data.packages.map((p, i) => (
                  <Reveal as="article" className={`package-card ${p.highlight ? "highlight" : ""}`} key={p.id} delay={i * 0.1}>
                    {p.highlight && <span className="package-flag">{p.subtitle}</span>}
                    <LogoMark className="package-mark" />
                    <h3>{p.name}</h3>
                    {!p.highlight && <p className="package-sub">{p.subtitle}</p>}
                    <div className="package-price">Price on request</div>
                    <ul className="check-list">
                      {p.features.map((f) => (
                        <li key={f}>
                          <Icon.Check />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link to={`/book?service=bridal&package=${p.id}`} className={`btn ${p.highlight ? "btn-gold" : "btn-ghost"} btn-block`}>
                      Enquire Now
                    </Link>
                  </Reveal>
                ))}
              </div>

              <div className="addons">
                <Reveal as="h3" className="addons-title">Add-ons</Reveal>
                <div className="addon-grid">
                  {data.addOns.map((a, i) => (
                    <Reveal className="addon" key={a.title} delay={i * 0.06}>
                      <h4>{a.title}</h4>
                      <p>{a.text}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section timeline-section dark-section">
        <svg className="section-curve top" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0 H1440 V40 C 1100 130, 760 10, 420 70 C 250 100, 110 90, 0 60 Z" />
        </svg>
        <div className="container">
          <SectionHead eyebrow="Bridal Timeline" title={<>Planning your <em>perfect</em> day</>} />
          <ol className="timeline">
            {TIMELINE.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.06}>
                <span className="timeline-dot" aria-hidden="true" />
                <span className="timeline-when">{t.when}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
        <svg className="section-curve bottom" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 120 H1440 V60 C 1250 20, 1050 110, 760 70 C 470 30, 260 110, 0 50 Z" />
        </svg>
      </section>

      <section className="section tips">
        <div className="container tips-grid">
          <div>
            <SectionHead align="left" eyebrow="Bride's Checklist" title={<>Tips for a <em>flawless</em> finish</>} />
            <Reveal as="p" className="muted">
              A little preparation goes a long way. These simple steps help your makeup look its best and last all
              day.
            </Reveal>
            <Reveal>
              <Link to="/faq" className="text-link">
                Read our FAQ <Icon.Arrow />
              </Link>
            </Reveal>
          </div>
          <ol className="tips-list">
            {TIPS.map((t, i) => (
              <Reveal as="li" key={t} delay={i * 0.05}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <p>{t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Let's plan your <em>bridal</em> look
          </>
        }
        text="Share your wedding date and venue to check availability."
      />
    </>
  );
}
