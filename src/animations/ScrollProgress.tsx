"use client";

import { useEffect, useRef } from "react";

/** Yellow bar across the top that fills as the page scrolls (reference: #progress). */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="from-yellow pointer-events-none fixed top-0 left-0 z-90 h-[3px] w-full origin-left scale-x-0 bg-linear-to-r to-[#f6cf6f]"
    />
  );
}
