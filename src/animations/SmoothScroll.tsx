"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { getGsap } from "./gsap";
import { usePrefersReducedMotion } from "./media";

let instance: Lenis | null = null;

/** Lets other components (modal, back-to-top, anchor links) pause or drive the smooth scroller. */
export function getLenis(): Lenis | null {
  return instance;
}

/** Lenis smooth scroll, kept in step with ScrollTrigger through gsap.ticker (as in the reference). */
export function SmoothScroll() {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const { gsap, ScrollTrigger } = getGsap();
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      instance = null;
    };
  }, [reduce]);

  return null;
}
