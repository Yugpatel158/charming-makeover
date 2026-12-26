import { useEffect, useRef } from "react";
import { lockScroll } from "../lib/smoothScroll.js";
import { Icon } from "./Icons.jsx";

/** Full-screen image viewer with keyboard navigation. */
export default function Lightbox({ items, index, onClose, onChange }) {
  const closeRef = useRef(null);
  const item = items[index];

  const go = (dir) => onChange((index + dir + items.length) % items.length);

  // Latest handlers for the key listener (registered once).
  const handlers = useRef({});
  handlers.current = { go, onClose };

  useEffect(() => {
    const prev = document.activeElement;
    document.body.style.overflow = "hidden";
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") handlers.current.onClose();
      if (e.key === "ArrowRight") handlers.current.go(1);
      if (e.key === "ArrowLeft") handlers.current.go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, []);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} className="lb-btn lb-close" onClick={onClose} aria-label="Close">
        <Icon.Close />
      </button>
      {items.length > 1 && (
        <>
          <button className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Previous image">
            <Icon.Arrow style={{ transform: "rotate(180deg)" }} />
          </button>
          <button className="lb-btn lb-next" onClick={() => go(1)} aria-label="Next image">
            <Icon.Arrow />
          </button>
        </>
      )}
      <img src={item.src} alt={item.title} />
      <p>
        {item.title} <span>· {index + 1} / {items.length}</span>
      </p>
    </div>
  );
}
