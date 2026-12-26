import { createElement, useEffect, useRef, useState } from "react";

let observer;
const callbacks = new WeakMap();

function getObserver() {
  if (observer || typeof IntersectionObserver === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callbacks.get(entry.target)?.();
          observer.unobserve(entry.target);
          callbacks.delete(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  return observer;
}

/** Fades content up when it scrolls into view. */
export default function Reveal({ as = "div", delay = 0, className = "", style, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const obs = getObserver();
    if (!el || !obs) {
      setShown(true);
      return undefined;
    }
    callbacks.set(el, () => setShown(true));
    obs.observe(el);
    return () => {
      obs.unobserve(el);
      callbacks.delete(el);
    };
  }, []);

  return createElement(
    as,
    {
      ...rest,
      ref,
      className: `reveal ${shown ? "is-in" : ""} ${className}`.trim(),
      style: delay ? { "--d": `${delay}s`, ...style } : style,
    },
    children
  );
}
