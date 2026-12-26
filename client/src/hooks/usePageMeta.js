import { useEffect } from "react";

const BRAND = "Charming Makeover";

/** Sets the document title and meta description for each page (SEO). */
export function usePageMeta(title, description, { noindex = false } = {}) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND}` : `${BRAND} | Makeup Artist in Ahmedabad & Himmatnagar`;

    let meta = document.querySelector('meta[name="description"]');
    if (description && meta) meta.setAttribute("content", description);

    let robots = document.querySelector('meta[name="robots"]');
    if (noindex) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.appendChild(robots);
      }
      robots.content = "noindex, nofollow";
    } else if (robots) {
      robots.remove();
    }
  }, [title, description, noindex]);
}
