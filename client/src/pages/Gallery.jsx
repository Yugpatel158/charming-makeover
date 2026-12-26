import { useCallback, useMemo, useState } from "react";
import { site } from "@content";
import Reveal from "../components/Reveal.jsx";
import Lightbox from "../components/Lightbox.jsx";
import InstagramFeed from "../components/InstagramFeed.jsx";
import { Icon } from "../components/Icons.jsx";
import { CtaBand, ErrorState, Loading, Media, PageHero } from "../components/ui.jsx";
import { useApi } from "../hooks/useApi.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function Gallery() {
  usePageMeta("Gallery", "Bridal, engagement, party and editorial makeup looks by Charming Makeover, Ahmedabad & Himmatnagar.");
  const { data, loading, error, reload } = useApi("/gallery");
  const [missing, setMissing] = useState(() => new Set());
  const [openIndex, setOpenIndex] = useState(null);

  const items = useMemo(() => data?.items ?? [], [data]);
  // Only photos that actually exist can be opened in the lightbox.
  const viewable = useMemo(() => items.filter((i) => !missing.has(i.id)), [items, missing]);

  const markMissing = useCallback((id) => {
    setMissing((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Our <em>signature</em> looks
          </>
        }
        subtitle="Bridal, engagement, party and editorial makeup, each look crafted to shine in person and on camera."
      />

      <section className="section gallery-page">
        <div className="container">
          {loading && <Loading label="Loading gallery…" />}
          {error && <ErrorState error={error} onRetry={reload} />}
          {data && (
            <div className="insta-grid">
              {items.map((p, i) => {
                const isMissing = missing.has(p.id);
                const open = () => {
                  const idx = viewable.findIndex((v) => v.id === p.id);
                  if (idx !== -1) setOpenIndex(idx);
                };
                return (
                  <Reveal key={p.id} delay={(i % 3) * 0.08} className="insta-cell">
                    <Media
                      src={p.src}
                      alt={p.title}
                      className="g-item insta-item"
                      style={p.w && p.h ? { aspectRatio: `${p.w} / ${p.h}` } : undefined}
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
                  </Reveal>
                );
              })}
            </div>
          )}

          <InstagramFeed
            title={
              <div className="section-head center insta-feed-head">
                <p className="eyebrow">Latest posts</p>
                <h2 className="section-title">
                  New on <em>{site.instagram.handle}</em>
                </h2>
              </div>
            }
          />

          <Reveal className="portfolio-insta">
            <p>Follow us for new looks, bridal reels and behind-the-scenes every week.</p>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <Icon.Instagram className="btn-icon" /> Follow {site.instagram.handle}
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
