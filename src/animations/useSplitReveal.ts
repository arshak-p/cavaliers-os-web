"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "./gsap";
import { usePrefersReducedMotion } from "./media";

interface SplitRevealOptions {
  /** Hero headings play on load (after a short delay) instead of on scroll. */
  immediate?: boolean;
}

/**
 * Words slide up from behind a mask (reference: .split-h).
 * The markup is split at render time by <Heading>: each word is `<span class="w"><i>word</i></span>`.
 * This hook only animates those `<i>` elements.
 */
export function useSplitReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { immediate = false }: SplitRevealOptions = {},
) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const words = el.querySelectorAll(".w > i");
    if (!words.length) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(words, {
        yPercent: 110,
        rotate: 4,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.035,
        delay: immediate ? 0.35 : 0,
        scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%" },
      });
    }, el);
    return () => ctx.revert();
  }, [ref, reduce, immediate]);
}
