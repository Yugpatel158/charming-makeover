import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { Icon, ServiceIcon } from "../components/Icons.jsx";
import { CtaBand, ErrorState, Loading, Media, PageHero } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { scrollToTarget } from "../lib/smoothScroll.js";

export default function Services() {
  usePageMeta(
    "Services",
    "Bridal makeup, engagement and reception looks, party glam, HD and airbrush makeup and hairstyling in Ahmedabad and Himmatnagar."
  );
  const { data, loading, error, reload } = useApi("/services");
  const { hash } = useLocation();

  // Deep links like /services#bridal: scroll once the content has loaded.
  useEffect(() => {
    if (!data || !hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) requestAnimationFrame(() => scrollToTarget(el, { offset: -90 }));
  }, [data, hash]);

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Artistry for every <em>occasion</em>
          </>
        }
        subtitle="From the bride to her family and guests, each look is created with care, premium products and attention to detail."
      />

      {data && (
        <nav className="service-jump" aria-label="Services">
          <div className="container service-jump-inner">
            {data.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.title}
              </a>
            ))}
          </div>
        </nav>
      )}

      <section className="section services-list">
        <div className="container">
          {loading && <Loading label="Loading services…" />}
          {error && <ErrorState error={error} onRetry={reload} />}
          {data?.map((s, i) => (
            <article className={`service-row ${i % 2 ? "reverse" : ""}`} id={s.id} key={s.id}>
              <Reveal className="service-row-media">
                <Media className="arch-soft" src={`/images/services/${s.id}.jpg?v=2`} alt={s.title} />
                <span className="service-row-num">{String(i + 1).padStart(2, "0")}</span>
              </Reveal>
              <Reveal className="service-row-copy" delay={0.1}>
                <div className="service-icon light">
                  <ServiceIcon name={s.icon} />
                </div>
                <h2>{s.title}</h2>
                <p className="lead">{s.short}</p>
                <p>{s.description}</p>
                {s.includes?.length > 0 && (
                  <ul className="check-list">
                    {s.includes.map((inc) => (
                      <li key={inc}>
                        <Icon.Check />
                        {inc}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="service-row-actions">
                  <Link to={`/book?service=${s.id}`} className="btn btn-gold btn-sm">
                    Book this service
                  </Link>
                  <span className="price-note">Price on request</span>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title={
          <>
            Not sure which look is <em>right</em>?
          </>
        }
        text="Send us your outfit and event details. We'll suggest the perfect look for you."
      />
    </>
  );
}
