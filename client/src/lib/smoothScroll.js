/**
 * Site-wide smooth scrolling (Lenis). Wheel and trackpad scrolling glide
 * instead of jumping. Turned off for visitors who prefer reduced motion;
 * touch devices keep their native scrolling.
 */
import Lenis from "lenis";

let lenis = null;
let frame = 0;

export function startSmoothScroll() {
  if (lenis || typeof window === "undefined") return lenis;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  lenis = new Lenis({
    lerp: 0.09, // lower = smoother glide
    smoothWheel: true,
    wheelMultiplier: 1,
    // let scrollable panels (mobile menu, lightbox) scroll on their own
    prevent: (node) => Boolean(node.closest?.("[data-lenis-prevent], .nav, .lightbox")),
  });
  const loop = (time) => {
    lenis?.raf(time);
    frame = requestAnimationFrame(loop);
  };
  frame = requestAnimationFrame(loop);
  return lenis;
}

export function stopSmoothScroll() {
  cancelAnimationFrame(frame);
  lenis?.destroy();
  lenis = null;
}

/** Pause scrolling (e.g. while a menu or lightbox is open). */
export function lockScroll(locked) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

/** Scroll to the top, a pixel position or an element, smoothly unless immediate. */
export function scrollToTarget(target, { immediate = false, offset = 0 } = {}) {
  if (lenis) {
    // force: also works while scrolling is paused (e.g. the mobile menu is closing)
    lenis.scrollTo(target, { immediate, offset, duration: immediate ? 0 : 1.1, force: true });
    return;
  }
  const behavior = immediate ? "instant" : "smooth";
  if (typeof target === "number") window.scrollTo({ top: target + offset, behavior });
  else target?.scrollIntoView?.({ behavior, block: "start" });
}
