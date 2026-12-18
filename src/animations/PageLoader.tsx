"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "./gsap";
import { LogoMark } from "@/components/ui/LogoMark";

const SEEN_KEY = "cav_loader_seen";

/**
 * Green intro screen with spinning logo and a percentage counter (reference: #loader).
 * Shown once per browser session. It covers the page in the server HTML so there is no flash of unstyled content,
 * then wipes away. With reduced motion, or when already seen this session, it is removed immediately.
 */
export function PageLoader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const num = counter.current;
    if (!el || !num) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = false;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      el.style.display = "none";
      return;
    }

    let p = 0;
    const timer = window.setInterval(() => {
      p = Math.min(100, p + Math.ceil(Math.random() * 9));
      num.textContent = String(p);
      if (p >= 100) {
        window.clearInterval(timer);
        finish();
      }
    }, 45);

    const { gsap } = getGsap();
    let tl: gsap.core.Timeline | undefined;
    function finish() {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* storage unavailable: loader simply shows again next visit */
      }
      tl = gsap
        .timeline()
        .to(inner.current, { y: -40, opacity: 0, duration: 0.5, ease: "power2.in" })
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "-=0.1")
        .set(el, { display: "none" });
    }

    return () => {
      window.clearInterval(timer);
      tl?.kill();
    };
  }, []);

  return (
    <div ref={root} className="fx-loader" role="status" aria-label="Loading">
      <div ref={inner} className="flex flex-col items-center gap-[18px]">
        <LogoMark variant="light" width={64} className="fx-loader-logo" />
        <div className="flex gap-3 overflow-hidden text-[34px] font-medium tracking-[-0.02em]">
          <span className="fx-loader-word">cavaliers</span>
          <span className="fx-loader-word text-yellow [animation-delay:.12s]">os</span>
        </div>
      </div>
      <div
        className="text-cream/15 fixed right-12 bottom-9 text-[120px] leading-none font-semibold tracking-[-0.05em]"
        aria-hidden="true"
      >
        <b ref={counter} className="font-semibold">
          0
        </b>
        <i className="text-[40px] not-italic">%</i>
      </div>
    </div>
  );
}
