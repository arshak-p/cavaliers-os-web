"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "./gsap";
import { usePrefersReducedMotion } from "./media";

interface RevealOptions {
  /** Animate the element's children (staggered) instead of the element itself. */
  stagger?: boolean;
  /** Start position for ScrollTrigger. Reference value: top 88% (top 85% for groups). */
  start?: string;
}

/**
 * Fade-up reveal when the element scrolls into view (reference: .rv and .stag).
 * Only opacity and transform are animated. With reduced motion nothing is hidden.
 */
export function useReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { stagger = false, start }: RevealOptions = {},
) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(stagger ? Array.from(el.children) : el, {
        y: stagger ? 50 : 44,
        opacity: 0,
        duration: stagger ? 1 : 1.1,
        ease: "expo.out",
        stagger: stagger ? 0.08 : 0,
        scrollTrigger: { trigger: el, start: start ?? (stagger ? "top 85%" : "top 88%") },
      });
    }, el);
    return () => ctx.revert();
  }, [ref, reduce, stagger, start]);
}
