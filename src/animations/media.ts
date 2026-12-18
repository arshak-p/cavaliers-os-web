"use client";

import { useSyncExternalStore } from "react";

function subscribeTo(query: string) {
  return (onChange: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  };
}

export function useMediaQuery(query: string, serverValue: boolean): boolean {
  return useSyncExternalStore(
    subscribeTo(query),
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** True when the visitor asked the OS for reduced motion. Server value is true: render static first. */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", true);
}

/** True for mouse-like pointers. Cursor, magnetic and tilt effects run only here. */
export function usePointerFine(): boolean {
  return useMediaQuery("(pointer: fine)", false);
}

/** Convenience: scroll and reveal animations are allowed. */
export function useCanAnimate(): boolean {
  return !usePrefersReducedMotion();
}
