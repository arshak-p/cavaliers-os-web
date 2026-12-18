"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "./gsap";
import { usePrefersReducedMotion } from "./media";

/**
 * Image parallax inside its frame (reference: .par img).
 * Attach the ref to the element that moves (the image); its parent is the scroll trigger.
 * The image must be taller than its frame (scale it up) so the movement never shows an edge.
 */
export function useParallax<T extends HTMLElement>(ref: RefObject<T | null>, amount = 6) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !el.parentElement) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [ref, reduce, amount]);
}
