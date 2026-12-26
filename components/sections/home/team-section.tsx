"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { SectionHead } from "@/components/ui/section-head";
import { cn } from "@/lib/utils";
import type { TeamContent } from "@/types/home";

// Card backgrounds, text colour and decorative shape colours, in team order
const CARD_STYLES: readonly {
  bg: string;
  text: string;
  shapeA: string;
  shapeB: string;
  pill?: string;
}[] = [
  { bg: "bg-yellow", text: "text-white", shapeA: "bg-green", shapeB: "bg-white" },
  { bg: "bg-green", text: "text-white", shapeA: "bg-yellow", shapeB: "bg-sage" },
  { bg: "bg-sage", text: "text-white", shapeA: "bg-green", shapeB: "bg-yellow" },
  {
    bg: "bg-[#F3D27A]",
    text: "text-green",
    shapeA: "bg-sage",
    shapeB: "bg-white",
    pill: "bg-green text-white",
  },
] as const;

// Meet the team: four portrait cards, the one you hover or focus expands to show the full name and
// role
export const TeamSection = ({ content }: { content: TeamContent }) => {
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="team-title" className="bg-cream py-16 sm:py-24">
      <Container>
        <span id="team-title" className="sr-only">
          {content.heading}
        </span>
        <SectionHead
          align="center"
          title={content.heading}
          lead={content.lead}
          titleWidth={780}
          leadWidth={620}
        />
        <ul className="m-0 mt-14 flex list-none flex-col gap-5 p-0 md:h-[520px] md:flex-row">
          {content.members.map((member, i) => {
            const style = CARD_STYLES[i % CARD_STYLES.length];
            const on = active === i;
            const [first, ...rest] = member.name.split(" ");
            return (
              <li
                key={member.name}
                tabIndex={0}
                aria-label={`${member.name}, ${member.role}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "focus-visible:ring-green/40 relative h-[420px] min-w-0 cursor-pointer overflow-hidden rounded-[36px] transition-[flex-grow] duration-[800ms] ease-[cubic-bezier(.65,0,.35,1)] outline-none focus-visible:ring-4 md:h-auto md:flex-1",
                  style.bg,
                  style.text,
                  on && "md:flex-[2.35]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute z-[1] rounded-full transition-all duration-[800ms] ease-[cubic-bezier(.65,0,.35,1)]",
                    style.shapeA,
                    on
                      ? "bottom-[16%] left-[34%] size-[170px] opacity-90 md:left-[38%]"
                      : "bottom-[26%] left-[18%] size-[150px] opacity-90",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute z-[3] rounded-full transition-all duration-[800ms]",
                    style.shapeB,
                    on ? "bottom-[30px] left-10 size-[70px]" : "-bottom-3.5 -left-3.5 size-[60px]",
                  )}
                />
                <Image
                  src={member.image}
                  alt=""
                  width={640}
                  height={760}
                  sizes="(min-width: 768px) 40vw, 90vw"
                  className={cn(
                    "pointer-events-none absolute bottom-0 z-[2] h-[80%] w-auto max-w-none -translate-x-1/2 drop-shadow-[0_18px_30px_rgba(0,0,0,.12)] transition-[left,height] duration-[800ms] ease-[cubic-bezier(.65,0,.35,1)]",
                    on ? "left-1/2 h-[84%] md:left-[66%]" : "left-1/2",
                  )}
                />
                <p
                  className={cn(
                    "absolute inset-x-0 top-[34px] z-[3] m-0 text-center text-2xl leading-[1.2] font-medium tracking-[-0.01em] transition-[opacity,transform,translate,scale,rotate] duration-500 max-md:hidden md:max-lg:text-[17px]",
                    on && "md:-translate-y-2.5 md:opacity-0",
                  )}
                >
                  {first}
                  <br />
                  {rest.join(" ")}
                </p>
                <div
                  className={cn(
                    "absolute top-10 left-6 z-[3] translate-y-3.5 opacity-0 transition-[opacity,transform,translate,scale,rotate] duration-[600ms] max-md:translate-y-0 max-md:opacity-100 md:left-10",
                    on && "translate-y-0 opacity-100 delay-[250ms]",
                  )}
                >
                  <p className="m-0 text-[clamp(32px,3.2vw,44px)] leading-[1.02] font-semibold tracking-[-0.035em]">
                    {first}
                    <br />
                    {rest.join(" ")}
                  </p>
                  <span
                    className={cn(
                      "mt-[18px] inline-block rounded-[22px] px-[18px] py-[9px] text-[15px] font-semibold",
                      style.pill ?? "text-green bg-white",
                    )}
                  >
                    {member.role}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={content.buttons[0].href} variant="green" magnetic>
            {content.buttons[0].label}
          </Button>
          <Button href={content.buttons[1].href} variant="outline" magnetic>
            {content.buttons[1].label}
          </Button>
        </div>
      </Container>
    </section>
  );
};
