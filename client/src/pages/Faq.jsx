import { useState } from "react";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import { Icon } from "../components/Icons.jsx";
import { CtaBand, ErrorState, Loading, PageHero } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function Faq() {
  usePageMeta("FAQ", "Answers to common questions about bridal makeup, booking, trials, products and travel with Charming Makeover.");
  const { data, loading, error, reload } = useApi("/faqs");
  const [active, setActive] = useState("All");

  const categories = data ? ["All", ...data.map((g) => g.category)] : [];
  const groups = data ? (active === "All" ? data : data.filter((g) => g.category === active)) : [];

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Frequently asked <em>questions</em>
          </>
        }
        subtitle="Everything you need to know about booking, bridal preparation, products and travel."
      />

      <section className="section faq">
        <div className="container faq-grid">
          <aside className="faq-intro">
            <Reveal as="p" className="eyebrow">Good to Know</Reveal>
            <Reveal as="h2" className="section-title" delay={0.06}>
              Still have a <em>question?</em>
            </Reveal>
            <Reveal as="p" delay={0.1}>
              Can't find what you're looking for? Message us on WhatsApp and we'll get back to you.
            </Reveal>
            <Reveal delay={0.14}>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                <Icon.WhatsApp className="btn-icon" /> Chat on WhatsApp
              </a>
            </Reveal>
          </aside>

          <div>
            {loading && <Loading />}
            {error && <ErrorState error={error} onRetry={reload} />}
            {data && (
              <>
                <div className="filters left" role="tablist" aria-label="FAQ categories">
                  {categories.map((c) => (
                    <button key={c} role="tab" aria-selected={active === c} className={active === c ? "is-active" : ""} onClick={() => setActive(c)}>
                      {c}
                    </button>
                  ))}
                </div>
                {groups.map((g) => (
                  <div className="faq-group" key={g.category}>
                    {active === "All" && <h3 className="faq-group-title">{g.category}</h3>}
                    <div className="faq-list">
                      {g.items.map((item) => (
                        <details key={item.q}>
                          <summary>{item.q}</summary>
                          <p>{item.a}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
