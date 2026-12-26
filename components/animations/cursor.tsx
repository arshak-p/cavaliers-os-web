"use client";

import { useEffect, useRef } from "react";
import { usePointerFine, usePrefersReducedMotion } from "@/hooks/use-media";

type Mood = "idle" | "link" | "hire" | "apply" | "profile" | "view" | "drag" | "text";

// Words shown inside the cursor for each mood
const LABELS: Partial<Record<Mood, string>> = {
  hire: "HIRE",
  apply: "APPLY",
  profile: "PROFILE",
  view: "VIEW",
  drag: "DRAG",
};

const HIRE_PATHS = /^\/(post-job|get-started|find-talent|talent-search|talent-network|hire)/;
const APPLY_PATHS = /^\/(jobs|find-work|freelance-jobs|internships)/;

// Picks the cursor mood for whatever sits under the pointer: the client's services drive the
// wording
export function moodFor(target: Element | null): Mood {
  if (!target) return "idle";
  const explicit = target.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
  if (explicit === "view" || explicit === "drag") return explicit;
  if (target.closest("input:not([type=checkbox]):not([type=radio]):not([type=range]), textarea")) {
    return "text";
  }
  const link = target.closest<HTMLAnchorElement>("a[href]");
  if (link) {
    const path = link.getAttribute("href") ?? "";
    if (path.startsWith("/freelancers/")) return "profile";
    if (HIRE_PATHS.test(path)) return "hire";
    if (APPLY_PATHS.test(path)) return "apply";
  }
  if (target.closest("a, button, label, select, summary, [role=button], [role=tab]")) return "link";
  return "idle";
}

// Team-mate cursor: a brand arrow that sits exactly on the pointer, with a name tag gliding after
// it, like a recruiter working beside the visitor
export const Cursor = () => {
  const fine = usePointerFine();
  const reduce = usePrefersReducedMotion();
  const enabled = fine && !reduce;
  const tag = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tagEl = tag.current;
    const arrowEl = arrow.current;
    const labelEl = label.current;
    if (!enabled || !tagEl || !arrowEl || !labelEl) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;
    let last = 0;
    let shown = false;

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const setMood = (target: Element | null) => {
      const mood = moodFor(target);
      if (tagEl.dataset.mood === mood) return;
      tagEl.dataset.mood = mood;
      arrowEl.dataset.mood = mood;
      labelEl.textContent = LABELS[mood] ?? "";
    };
    // The tag only animates while it is catching up, at the same speed on any screen refresh rate
    const loop = (now: number) => {
      const ease = 1 - Math.pow(0.78, Math.min(now - last, 64) / 16.7);
      last = now;
      rx += (mx - rx) * ease;
      ry += (my - ry) * ease;
      const settled = Math.abs(mx - rx) < 0.1 && Math.abs(my - ry) < 0.1;
      if (settled) {
        rx = mx;
        ry = my;
      }
      place(tagEl, rx, ry);
      // Keep the tag on screen near the right edge
      tagEl.classList.toggle("is-flipped", mx > window.innerWidth - 130);
      raf = settled ? 0 : requestAnimationFrame(loop);
    };
    const follow = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      place(arrowEl, mx, my);
      if (!shown) {
        // Appear under the pointer instead of flying in from where it last left
        shown = true;
        rx = mx;
        ry = my;
        place(tagEl, rx, ry);
        root.classList.add("cursor-on");
      }
      follow();
    };
    const onOver = (e: MouseEvent) => setMood(e.target instanceof Element ? e.target : null);
    // Content moves under a still pointer while scrolling
    const onScroll = () => {
      if (shown) setMood(document.elementFromPoint(mx, my));
    };
    const onDown = (e: MouseEvent) => {
      arrowEl.classList.add("is-down");
      if (tagEl.dataset.mood === "text") return;
      const ripple = document.createElement("i");
      ripple.className = "fx-ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.addEventListener("animationend", () => ripple.remove());
      document.body.append(ripple);
    };
    const onUp = () => arrowEl.classList.remove("is-down");
    const onLeave = () => {
      shown = false;
      root.classList.remove("cursor-on");
      onUp();
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousedown", onDown, true);
    window.addEventListener("mouseup", onUp, true);
    window.addEventListener("blur", onLeave);
    root.addEventListener("mouseleave", onLeave);
    return () => {
      root.classList.remove("has-cursor", "cursor-on");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousedown", onDown, true);
      window.removeEventListener("mouseup", onUp, true);
      window.removeEventListener("blur", onLeave);
      root.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      document.querySelectorAll(".fx-ripple").forEach((r) => r.remove());
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={tag} aria-hidden="true" className="fx-cursor" data-mood="idle">
        <span ref={label} className="fx-cursor-tag" />
      </div>
      <div ref={arrow} aria-hidden="true" className="fx-cursor-arrow" data-mood="idle">
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path d="M3 3l7.2 18 2.5-7.3L20 11.2z" />
        </svg>
      </div>
    </>
  );
};
