"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/animations/gsap";
import { usePrefersReducedMotion } from "@/animations/media";

/**
 * Giant footer wordmark. Its font size is measured so the text spans exactly the content width
 * (reference: fitW), and its letters rise in when scrolled into view.
 * Decorative: the brand name is already in the footer, so it is hidden from assistive tech.
 */
export function FooterWordmark({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();

  // Fit the text to the container width.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "100px";
      const range = document.createRange();
      range.selectNodeContents(el);
      const textWidth = range.getBoundingClientRect().width;
      const boxWidth = el.getBoundingClientRect().width;
      if (textWidth > 0 && boxWidth > 0)
        el.style.fontSize = `${((100 * boxWidth) / textWidth) * 0.995}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    void document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [text]);

  // Letters rise in.
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("span"), {
        yPercent: 100,
        opacity: 0,
        stagger: 0.04,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 95%" },
      });
    }, el);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="text-yellow mt-5 overflow-hidden text-[clamp(70px,15.5vw,230px)] leading-[0.82] font-semibold tracking-[-0.06em] whitespace-nowrap select-none"
    >
      {Array.from(text).map((ch, i) => (
        <span key={i} className="inline-block">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </div>
  );
}
