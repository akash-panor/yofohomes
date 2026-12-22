"use client";

import { useEffect, useRef, useState, type DependencyList } from "react";

/** Adds `is-in` to `.rv` elements as they scroll into view; re-scans when deps change. */
export function useReveal(deps: DependencyList = []) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".rv:not(.is-in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Cubic ease-out tween from the previous target to `target`. */
export function useTween(target: number, duration = 650): number {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  const raf = useRef(0);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(start + (target - start) * eased);
      if (p < 1) raf.current = requestAnimationFrame(step);
      else from.current = target;
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);
  return value;
}

/**
 * Scrolls to the element with this id on the page in view. Next keeps recently
 * visited routes mounted but hidden (Activity), so an id such as "contact" can
 * occur more than once; the hidden copies have no layout boxes.
 */
export function scrollToId(id: string) {
  Array.from(document.querySelectorAll<HTMLElement>(`[id="${id}"]`))
    .find((el) => el.getClientRects().length > 0)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}
