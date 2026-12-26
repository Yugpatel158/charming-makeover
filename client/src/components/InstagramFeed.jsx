import { useEffect } from "react";
import { useApi } from "../hooks/useApi.js";
import Reveal from "./Reveal.jsx";

const SCRIPT_SRC = "https://www.instagram.com/embed.js";

function loadEmbedScript() {
  if (window.instgrm) return Promise.resolve(window.instgrm);
  let script = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
  if (!script) {
    script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }
  return new Promise((resolve, reject) => {
    script.addEventListener("load", () => resolve(window.instgrm), { once: true });
    script.addEventListener("error", reject, { once: true });
  });
}

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/*
 * Instagram's embed.js replaces each <blockquote> with an iframe. React only owns the
 * wrapper <div>, and the blockquote lives in innerHTML, so React never touches nodes
 * that Instagram has swapped out.
 */
function Embed({ url }) {
  const html = `<blockquote class="instagram-media" data-instgrm-permalink="${escapeAttr(url)}?utm_source=ig_embed" data-instgrm-version="14"><a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer">View this post on Instagram</a></blockquote>`;
  return <div className="insta-embed" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Grid of official Instagram post embeds. Renders nothing until posts are added in content.js. */
export default function InstagramFeed({ limit, title, children }) {
  const { data } = useApi(limit ? `/instagram?limit=${limit}` : "/instagram");
  const posts = data?.posts || [];

  useEffect(() => {
    if (!posts.length) return;
    let cancelled = false;
    loadEmbedScript()
      .then((instgrm) => {
        if (!cancelled) instgrm?.Embeds?.process();
      })
      .catch(() => {
        /* Embeds fall back to plain "View on Instagram" links */
      });
    return () => {
      cancelled = true;
    };
  }, [posts.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!posts.length) return null;

  return (
    <div className="insta-feed-wrap">
      {title}
      <Reveal className="insta-feed">
        {posts.map((url) => (
          <Embed key={url} url={url} />
        ))}
      </Reveal>
      {children}
    </div>
  );
}
