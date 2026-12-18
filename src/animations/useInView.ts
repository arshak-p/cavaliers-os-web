"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./media";

/**
 * True once the element has scrolled into view (and stays true). With reduced motion it is true from the
 * start, so content that animates in is simply shown. Used for CSS-driven reveals such as the vetting bars.
 */
export function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const reduce = usePrefersReducedMotion();
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduce, threshold]);

  return { ref, inView: reduce || seen };
}
