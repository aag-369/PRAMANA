"use client";

import { RefObject, useEffect, useState } from "react";

/**
 * True once the element has been reached — including when the viewer jumped past it.
 *
 * Framer's `whileInView` is built on IntersectionObserver, which only reports intersection
 * changes it actually observes between frames. An anchor-link jump, a Page Down, or a fast
 * wheel scroll can move an element from below the viewport to above it without a single
 * intersecting frame, and the animation then sits at its initial state permanently: a
 * section that never fades in, a bar that stays at zero width. That is not a hypothetical —
 * it is how the nav links move through this page.
 *
 * Comparing the element's rect against the viewport on every scroll cannot miss that case,
 * because "already above the fold" and "just came into view" are the same test. The cost is
 * one passive scroll listener per element, which stops listening the moment it has fired.
 */
export function useRevealed<T extends Element>(
  ref: RefObject<T | null>,
  offset = 0.08,
): boolean {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (revealed) return;
    const check = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * (1 - offset)) setRevealed(true);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [ref, revealed, offset]);

  return revealed;
}
