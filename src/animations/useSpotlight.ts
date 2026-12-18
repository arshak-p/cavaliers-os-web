"use client";

import { useEffect, type RefObject } from "react";
import { usePointerFine, usePrefersReducedMotion } from "./media";

interface SpotlightOptions {
  /** Also tilt the card in 3D toward the pointer (reference module: tilt3d). */
  tilt?: boolean;
}

/**
 * Card hover: sets --mx and --my so the CSS glow follows the pointer, and optionally tilts the card.
 * The glow itself is drawn by the `.fx-card` class in src/styles/effects.css.
 */
export function useSpotlight<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { tilt = false }: SpotlightOptions = {},
) {
  const fine = usePointerFine();
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduce) return;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (tilt) {
        const rx = (y / r.height - 0.5) * -5;
        const ry = (x / r.width - 0.5) * 6;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      }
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
  }, [ref, fine, reduce, tilt]);
}
