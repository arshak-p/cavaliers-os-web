"use client";

import { useState } from "react";
import { AudienceToggle } from "@/components/ui/audience-toggle";
import { Button } from "@/components/ui/button";
import { Disclosure } from "@/components/ui/disclosure";
import { Heading } from "@/components/ui/heading";
import { Container } from "@/components/layout/container";
import type { Audience, NeedsContent } from "@/types/home";

// "What do you need?" dark section: audience toggle on the left, a one-open accordion on the right
export const NeedsSection = ({ content }: { content: NeedsContent }) => {
  const [audience, setAudience] = useState<Audience>("employer");
  const [open, setOpen] = useState("01");
  const items = content[audience];

  function changeAudience(next: Audience) {
    setAudience(next);
    setOpen("01");
  }

  return (
    <section
      aria-labelledby="needs-title"
      className="bg-green text-cream relative overflow-clip py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="fx-orb border-yellow/40 pointer-events-none absolute top-1/2 right-[-180px] size-[700px] -translate-y-1/2 rounded-full border border-dashed"
      />
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_660px] lg:gap-20">
        <div className="lg:pt-24">
          <span id="needs-title" className="sr-only">
            {content.heading}
          </span>
          <Heading
            lines={[content.heading]}
            accent={false}
            tone="cream"
            className="text-big max-w-[500px]"
          />
          <p className="mt-6 mb-0 max-w-[430px] text-[17px] leading-[1.6] text-[#E6EEE9]">
            {content.lead}
          </p>
          <AudienceToggle
            tone="dark"
            label="Choose who you are"
            labels={["I’m Hiring", "I’m Looking for Work"]}
            value={audience}
            onChange={changeAudience}
            className="mt-8 max-w-[420px]"
          />
        </div>
        <div>
          <Disclosure
            key={audience}
            value={open}
            onValueChange={setOpen}
            items={items.map((item) => ({
              value: item.num,
              trigger: (
                <>
                  <span className="text-yellow text-sm">{item.num}</span>
                  <span className="flex-1 text-[19px] font-medium text-white transition-transform duration-400 group-hover:translate-x-1.5">
                    {item.title}
                  </span>
                </>
              ),
              content: (
                <>
                  <div className="mb-4 h-px bg-white/18" />
                  <p className="text-yellow m-0 text-xs font-semibold tracking-[0.12em]">
                    {item.tag}
                  </p>
                  <p className="mt-2.5 mb-[18px] max-w-[440px] text-base leading-[1.55] text-[#E6EEE9]">
                    {item.text}
                  </p>
                  <Button href={item.href} variant="yellow" size="sm">
                    {item.cta}
                  </Button>
                </>
              ),
            }))}
            itemClassName="mb-3 rounded-[20px] border border-white/16 transition-colors duration-400 hover:border-yellow data-[state=open]:border-yellow data-[state=open]:bg-white/6"
            triggerClassName="px-6 py-5"
            markerClassName="border-white/25 text-white group-data-[state=open]:border-yellow group-data-[state=open]:bg-yellow group-data-[state=open]:text-green"
            bodyClassName="px-6 pb-6 sm:pl-[58px]"
          />
          <p className="mt-5 mb-0 max-w-[560px] text-[13.5px] leading-[1.55] text-[#C9D6C3]">
            {content.footnote}
          </p>
        </div>
      </Container>
    </section>
  );
};
