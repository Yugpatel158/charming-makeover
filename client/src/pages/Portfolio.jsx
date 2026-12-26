import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import Lightbox from "../components/Lightbox.jsx";
import InstagramFeed from "../components/InstagramFeed.jsx";
import { Icon } from "../components/Icons.jsx";
import { CtaBand, ErrorState, Loading, Media, PageHero } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function Portfolio() {
  usePageMeta("Portfolio", "Bridal, engagement, reception and party makeup looks by Charming Makeover, Ahmedabad & Himmatnagar.");
  const { data, loading, error, reload } = useApi("/portfolio");
  const [params, setParams] = useSearchParams();
  const active = params.get("category") || "all";
  const [missing, setMissing] = useState(() => new Set());
  const [openIndex, setOpenIndex] = useState(null);

  const items = useMemo(() => {
    if (!data) return [];
    return active === "all" ? data.items : data.items.filter((i) => i.category === active);
  }, [data, active]);

  // Only photos that actually exist can be opened in the lightbox.
  const viewable = useMemo(() => items.filter((i) => !missing.has(i.id)), [items, missing]);

  const markMissing = useCallback((id) => {
    setMissing((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }, []);

  const setCategory = (id) => {
    setOpenIndex(null);
    setParams(id === "all" ? {} : { category: id }, { replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            A gallery of <em>charming</em> looks
          </>
        }
        subtitle="Real brides, real celebrations. Explore our bridal, engagement, reception and party work."
      />

      <section className="section portfolio-page">
        <div className="container">
          {loading && <Loading label="Loading portfolio…" />}
          {error && <ErrorState error={error} onRetry={reload} />}
          {data && (
            <>
              <div className="filters" role="tablist" aria-label="Filter portfolio">
                {data.categories.map((c) => (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={active === c.id}
                    className={active === c.id ? "is-active" : ""}
                    onClick={() => setCategory(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="gallery" key={active}>
                {items.map((p) => {
                  const isMissing = missing.has(p.id);
                  const open = () => {
                    const idx = viewable.findIndex((v) => v.id === p.id);
                    if (idx !== -1) setOpenIndex(idx);
                  };
                  return (
                    <Media
                      key={p.id}
                      src={p.src}
                      alt={p.title}
                      className={`g-item ${p.size || ""}`}
                      onMissing={() => markMissing(p.id)}
                      onClick={isMissing ? undefined : open}
                      onKeyDown={(e) => {
                        if (!isMissing && (e.key === "Enter" || e.key === " ")) {
                          e.preventDefault();
                          open();
                        }
                      }}
                      tabIndex={isMissing ? -1 : 0}
                      role={isMissing ? undefined : "button"}
                      aria-label={isMissing ? undefined : `Open ${p.title}`}
                    >
                      <figcaption>{p.title}</figcaption>
                    </Media>
                  );
                })}
              </div>
              {items.length === 0 && <p className="empty-note">No looks in this category yet.</p>}
            </>
          )}

          <InstagramFeed
            title={
              <div className="section-head center insta-feed-head">
                <p className="eyebrow">On Instagram</p>
                <h2 className="section-title">
                  Latest from <em>{site.instagram.handle}</em>
                </h2>
              </div>
            }
          />

          <Reveal className="portfolio-insta">
            <p>See our latest work and behind-the-scenes on Instagram.</p>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Icon.Instagram className="btn-icon" /> {site.instagram.handle}
            </a>
          </Reveal>
        </div>
      </section>

      {openIndex !== null && viewable[openIndex] && (
        <Lightbox items={viewable} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
      )}

      <CtaBand />
    </>
  );
}
