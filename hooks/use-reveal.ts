"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "./use-media";

interface RevealOptions {
  // Animate the element's children (staggered) instead of the element itself
  stagger?: boolean;
  // Start position for ScrollTrigger
  start?: string;
}

// Fade-up reveal when the element scrolls into view
export function useReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { stagger = false, start }: RevealOptions = {},
) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    // Tells the page-wide scroll effects to leave this block alone
    el.dataset.reveal = "";
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const targets = stagger ? Array.from(el.children) : [el];
      // A CSS transition on a target (hover effects) would fight the tween and leave it invisible
      gsap.set(targets, { transition: "none" });
      gsap.from(targets, {
        y: stagger ? 50 : 44,
        opacity: 0,
        duration: stagger ? 1 : 1.1,
        ease: "expo.out",
        stagger: stagger ? 0.08 : 0,
        scrollTrigger: { trigger: el, start: start ?? (stagger ? "top 85%" : "top 88%") },
        // Hand the element back to its stylesheet so hover effects work afterwards
        onComplete: () => {
          gsap.set(targets, { clearProps: "transition,transform,translate,rotate,scale,opacity" });
        },
      });
    }, el);
    return () => ctx.revert();
  }, [ref, reduce, stagger, start]);
}
