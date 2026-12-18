"use client";

import { useEffect, useRef } from "react";
import { usePointerFine, usePrefersReducedMotion } from "./media";

type Mood = "idle" | "link" | "hire" | "apply" | "profile" | "view" | "drag" | "text";

/** Words shown inside the cursor for each mood. */
const LABELS: Partial<Record<Mood, string>> = {
  hire: "HIRE",
  apply: "APPLY",
  profile: "PROFILE",
  view: "VIEW",
  drag: "DRAG",
};

const HIRE_PATHS = /^\/(post-job|get-started|find-talent|talent-search|talent-network|hire)/;
const APPLY_PATHS = /^\/(jobs|find-work|freelance-jobs|internships)/;

/** Picks the cursor mood for whatever sits under the pointer: the client's services drive the wording. */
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

/**
 * Talent-network cursor (replaces the plain ring).
 * - A yellow core follows the pointer exactly; a green "profile" ring trails it, with a verified tick and a small
 *   satellite orbiting it, like a vetted freelancer joining the network. Two trailing nodes follow with more lag.
 * - Over hiring links the ring widens into a pill that says HIRE, over jobs APPLY, over a freelancer PROFILE,
 *   and VIEW / DRAG over elements marked with data-cursor. Other clickable things show an arrow.
 * - Pressing shrinks the ring; text fields turn it into a thin caret bar.
 * Only for pointer-fine devices without reduced motion; it sets html.has-cursor so the native cursor is hidden.
 */
export function Cursor() {
  const fine = usePointerFine();
  const reduce = usePrefersReducedMotion();
  const enabled = fine && !reduce;
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const node1 = useRef<HTMLDivElement>(null);
  const node2 = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ringEl = ring.current;
    const dotEl = dot.current;
    const n1 = node1.current;
    const n2 = node2.current;
    const labelEl = label.current;
    if (!enabled || !ringEl || !dotEl || !n1 || !n2 || !labelEl) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let ax = mx;
    let ay = my;
    let bx = mx;
    let by = my;
    let raf = 0;
    let shown = false;

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const show = () => {
      if (shown) return;
      shown = true;
      root.classList.add("cursor-on");
    };
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      place(dotEl, mx, my);
      show();
    };
    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ax += (mx - ax) * 0.11;
      ay += (my - ay) * 0.11;
      bx += (mx - bx) * 0.06;
      by += (my - by) * 0.06;
      place(ringEl, rx, ry);
      place(n1, ax, ay);
      place(n2, bx, by);
      raf = requestAnimationFrame(loop);
    };
    const onOver = (e: MouseEvent) => {
      const mood = moodFor(e.target instanceof Element ? e.target : null);
      ringEl.dataset.mood = mood;
      labelEl.textContent = LABELS[mood] ?? "";
    };
    const onDown = () => ringEl.classList.add("is-down");
    const onUp = () => ringEl.classList.remove("is-down");
    const onLeave = () => {
      shown = false;
      root.classList.remove("cursor-on");
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      root.classList.remove("has-cursor", "cursor-on");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={node2} aria-hidden="true" className="fx-cursor-node fx-cursor-node--b" />
      <div ref={node1} aria-hidden="true" className="fx-cursor-node fx-cursor-node--a" />
      <div ref={ring} aria-hidden="true" className="fx-cursor" data-mood="idle">
        <i className="fx-cursor-orbit" />
        <svg className="fx-cursor-tick" viewBox="0 0 24 24" width="12" height="12">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <svg className="fx-cursor-arrow" viewBox="0 0 24 24" width="14" height="14">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
        <span ref={label} />
      </div>
      <div ref={dot} aria-hidden="true" className="fx-cursor-dot" />
    </>
  );
}
