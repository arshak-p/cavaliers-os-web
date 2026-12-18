"use client";

import { useEffect, type RefObject } from "react";
import { usePointerFine, usePrefersReducedMotion } from "./media";

/**
 * Magnetic pull: the element drifts toward the pointer while hovered (reference: .mag).
 * Pointer-fine devices only, and never with reduced motion.
 */
export function useMagnetic<T extends HTMLElement>(ref: RefObject<T | null>) {
  const fine = usePointerFine();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduce) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.18;
      const y = (e.clientY - r.top - r.height / 2) * 0.28;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const onLeave = () => {
      el.style.transform = "";
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.style.transform = "";
    };
  }, [ref, fine, reduce]);
}
