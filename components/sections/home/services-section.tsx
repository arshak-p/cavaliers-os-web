"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { SectionHead } from "@/components/ui/section-head";
import { cn } from "@/lib/utils";
import type { ServicesContent } from "@/types/home";

function Check() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-green flex-none"
      aria-hidden="true"
    >
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

// Services and engagement models: five tabs on the left, the selected service's detail card on the
// right
export const ServicesSection = ({ content }: { content: ServicesContent }) => {
  return (
    <section aria-labelledby="services-title" className="bg-cream py-16 sm:py-24">
      <Container>
        <span id="services-title" className="sr-only">
          {content.heading}
        </span>
        <SectionHead
          align="center"
          title={content.heading}
          lead={content.lead}
          titleWidth={820}
          leadWidth={520}
        />
        <Tabs.Root
          defaultValue="0"
          orientation="vertical"
          className="mt-12 grid items-start gap-8 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-[30px]"
        >
          <Tabs.List aria-label="Services" className="flex flex-col gap-2.5">
            {content.tabs.map((tab, i) => (
              <Tabs.Trigger
                key={tab.num}
                value={String(i)}
                className="ink group border-line text-green data-[state=active]:bg-green data-[state=active]:border-green focus-visible:ring-green after:!bg-cream flex w-full cursor-pointer items-center gap-4 rounded-[20px] border bg-white px-[22px] py-5 text-left transition-[transform,translate,scale,rotate,background-color] duration-500 outline-none hover:translate-x-2 focus-visible:ring-2 data-[state=active]:text-white data-[state=active]:hover:text-white"
              >
                <span className="text-sage group-data-[state=active]:text-yellow text-[13px] font-semibold">
                  {tab.num}
                </span>
                <span className="flex-1 text-[17px] leading-[22px] font-semibold">{tab.label}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                  className="group-data-[state=active]:text-yellow transition-transform duration-500 group-data-[state=active]:rotate-45"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <div className="border-line rounded-[30px] border bg-white p-6 shadow-[0_40px_70px_-40px_rgba(11,82,36,.45)] sm:p-[41px]">
            {content.items.map((item, i) => (
              <Tabs.Content key={item.kicker} value={String(i)} className="outline-none">
                <div className="animate-[fx-fadeup_.6s_var(--ease)_both]">
                  <p className="text-sage m-0 text-[13px] leading-4 font-semibold tracking-[0.12em]">
                    {item.kicker}
                  </p>
                  <h3 className="text-green m-0 mt-3.5 text-[clamp(28px,2.6vw,36px)] leading-[1.1] font-semibold tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="text-muted mt-3.5 mb-[26px] text-base leading-[1.6]">{item.text}</p>
                  <p className="text-green m-0 mb-4 text-[13px] leading-4 font-semibold tracking-[0.1em]">
                    WHAT’S INCLUDED
                  </p>
                  <ul className="m-0 grid list-none gap-x-4 p-0 sm:grid-cols-2">
                    {item.included.map((inc) => (
                      <li
                        key={inc}
                        className="text-ink mb-[17.5px] flex items-center gap-2.5 text-[15px] leading-[19px]"
                      >
                        <Check />
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <div className="bg-cream mt-3.5 flex flex-col gap-5 rounded-[18px] px-5 py-[18px] sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <p className="text-sage m-0 text-xs leading-[15px] font-semibold tracking-[0.1em]">
                        PRICING
                      </p>
                      <p className="text-green m-0 mt-1 text-base leading-5">{item.pricing}</p>
                    </div>
                    <Button href={item.href} variant="green" magnetic className="self-start">
                      {item.cta}
                    </Button>
                  </div>
                </div>
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
        <div
          className={cn(
            "bg-green text-cream mt-10 flex flex-col items-start justify-between gap-6 rounded-[30px] p-8 md:flex-row md:items-center md:p-11",
          )}
        >
          <div className="max-w-[640px]">
            <p className="m-0 text-[clamp(22px,2.1vw,30px)] leading-[1.27] font-semibold tracking-[-0.02em]">
              {content.band.title}
            </p>
            <p className="m-0 mt-2.5 text-base leading-[1.6] text-[#C9D6C3]">{content.band.text}</p>
          </div>
          <Button href={content.band.href} variant="yellow" magnetic>
            {content.band.cta}
          </Button>
        </div>
      </Container>
    </section>
  );
};
