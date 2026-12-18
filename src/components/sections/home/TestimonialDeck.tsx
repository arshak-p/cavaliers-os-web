"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import type { Testimonial } from "@/types/home";

interface Pose {
  x: number;
  y: number;
  r: number;
  z: number;
}

/** Stable pseudo-random number in [-1, 1] so server and client agree on the starting layout. */
function noise(i: number, seed: number) {
  const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
}

function fan(count: number, seed: number): Pose[] {
  return Array.from({ length: count }, (_, i) => ({
    x: Math.round(noise(i, seed) * 190),
    y: Math.round(noise(i + 40, seed) * 70),
    r: Math.round(noise(i + 80, seed) * 13),
    z: i + 1,
  }));
}

function pile(count: number): Pose[] {
  return Array.from({ length: count }, (_, i) => ({
    x: (i % 3) * 4 - 4,
    y: i * 3 - count * 1.5,
    r: ((i % 3) - 1) * 1.6,
    z: i + 1,
  }));
}

const toneClass = {
  sage: "bg-sage text-white",
  white: "bg-white border border-line",
  gold: "bg-yellow",
} as const;

function Card({ item }: { item: Testimonial }) {
  const sage = item.tone === "sage";
  const gold = item.tone === "gold";
  return (
    <figure
      className={cn(
        "m-0 flex h-full flex-col gap-6 rounded-[28px] p-7 shadow-[0_24px_60px_-28px_rgba(11,82,36,.35)] sm:p-10 md:flex-row md:gap-12 md:px-11",
        toneClass[item.tone],
      )}
    >
      <div className="flex flex-col md:flex-[1.05]">
        <p
          className={cn(
            "m-0 text-xs font-semibold tracking-[0.12em]",
            sage ? "text-cream" : gold ? "text-green" : "text-sage",
          )}
        >
          {item.tag}
        </p>
        <span
          aria-hidden="true"
          className={cn(
            "mt-1.5 text-[90px] leading-[0.9] font-semibold",
            gold ? "text-green" : "text-yellow",
          )}
        >
          “
        </span>
        <blockquote
          className={cn(
            "m-0 text-[24px] leading-[1.15] font-semibold tracking-[-0.02em] md:text-[30px]",
            sage ? "text-white" : "text-green",
          )}
        >
          {item.headline}
        </blockquote>
      </div>
      <div className="flex flex-col md:flex-1 md:pt-7">
        <p
          className={cn(
            "m-0 text-[16.5px] leading-[1.65]",
            sage ? "text-[#EEF3EC]" : gold ? "text-[#2E4A20]" : "text-muted",
          )}
        >
          {item.text}
        </p>
        <figcaption className="mt-auto flex items-center gap-3 pt-6">
          <Image
            src={item.image}
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full object-cover"
          />
          <span>
            <b className={cn("block text-[15px]", sage ? "text-white" : "text-green")}>
              {item.name}
            </b>
            <span
              className={cn(
                "text-[13px]",
                sage ? "text-[#DCE6D7]" : gold ? "text-[#2E4A20]" : "text-muted",
              )}
            >
              {item.role}
            </span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

/**
 * A desk of testimonial cards you can drag, throw, shuffle or stack (wide screens).
 * On small screens the cards are a plain vertical list.
 */
export function TestimonialDeck({ items }: { items: Testimonial[] }) {
  const [poses, setPoses] = useState<Pose[]>(() => fan(items.length, 1));
  const [seed, setSeed] = useState(1);
  const [dragging, setDragging] = useState<number | null>(null);
  const drag = useRef<{
    index: number;
    px: number;
    py: number;
    base: Pose;
    vx: number;
    vy: number;
    lx: number;
    ly: number;
  } | null>(null);
  const raf = useRef(0);
  const top = useRef(items.length + 1);

  const shuffle = useCallback(() => {
    const next = seed + 1;
    setSeed(next);
    setPoses(fan(items.length, next));
  }, [items.length, seed]);

  const stack = useCallback(() => setPoses(pile(items.length)), [items.length]);

  function down(e: PointerEvent<HTMLLIElement>, index: number) {
    cancelAnimationFrame(raf.current);
    setDragging(index);
    e.currentTarget.setPointerCapture(e.pointerId);
    const base = { ...poses[index], z: top.current++ };
    setPoses((p) => p.map((pose, i) => (i === index ? base : pose)));
    drag.current = {
      index,
      px: e.clientX,
      py: e.clientY,
      base,
      vx: 0,
      vy: 0,
      lx: e.clientX,
      ly: e.clientY,
    };
  }

  function move(e: PointerEvent<HTMLLIElement>) {
    const d = drag.current;
    if (!d) return;
    d.vx = e.clientX - d.lx;
    d.vy = e.clientY - d.ly;
    d.lx = e.clientX;
    d.ly = e.clientY;
    const x = d.base.x + (e.clientX - d.px);
    const y = d.base.y + (e.clientY - d.py);
    setPoses((p) => p.map((pose, i) => (i === d.index ? { ...pose, x, y } : pose)));
  }

  function up() {
    const d = drag.current;
    drag.current = null;
    setDragging(null);
    if (!d) return;
    let { vx, vy } = d;
    const step = () => {
      vx *= 0.92;
      vy *= 0.92;
      if (Math.abs(vx) + Math.abs(vy) < 0.6) return;
      setPoses((p) =>
        p.map((pose, i) =>
          i === d.index
            ? {
                ...pose,
                x: Math.max(-420, Math.min(420, pose.x + vx)),
                y: Math.max(-180, Math.min(180, pose.y + vy)),
              }
            : pose,
        ),
      );
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }

  return (
    <div>
      <ul className="m-0 grid list-none gap-5 p-0 md:hidden">
        {items.map((item) => (
          <li key={item.headline}>
            <Card item={item} />
          </li>
        ))}
      </ul>

      <div className="bg-cream relative hidden overflow-hidden rounded-[36px] border border-[#EFE9D6] bg-[radial-gradient(rgba(11,82,36,.12)_1px,transparent_1.2px)] [background-size:22px_22px] md:block">
        <div className="relative z-[100] flex items-center justify-between p-5">
          <span className="text-green border-line rounded-full border bg-white px-3.5 py-2 text-xs font-medium">
            Drag, throw or pinch the cards
          </span>
          <span className="flex gap-2">
            {[
              ["Shuffle", shuffle],
              ["Stack", stack],
            ].map(([label, fn]) => (
              <button
                key={label as string}
                type="button"
                onClick={fn as () => void}
                className="text-green border-green hover:bg-green cursor-pointer rounded-full border bg-white px-4 py-2 text-xs font-semibold transition hover:text-white"
              >
                {label as string}
              </button>
            ))}
          </span>
        </div>
        <ul className="relative m-0 h-[560px] list-none p-0">
          {items.map((item, i) => {
            const pose = poses[i];
            return (
              <li
                key={item.headline}
                onPointerDown={(e) => down(e, i)}
                onPointerMove={move}
                onPointerUp={up}
                onPointerCancel={up}
                className="absolute top-[70px] left-1/2 h-[340px] w-[min(900px,92%)] cursor-grab touch-none select-none active:cursor-grabbing"
                style={{
                  zIndex: pose.z,
                  transform: `translate(calc(-50% + ${pose.x}px), ${pose.y}px) rotate(${pose.r}deg)`,
                  transformOrigin: "50% 100%",
                  transition: dragging === i ? "none" : "transform .6s var(--ease)",
                }}
              >
                <Card item={item} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
