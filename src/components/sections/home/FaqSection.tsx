"use client";

import { useState } from "react";
import { AudienceToggle } from "@/components/ui/AudienceToggle";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { Disclosure } from "@/components/ui/Disclosure";
import { Heading } from "@/components/ui/Heading";
import type { Audience, FaqContent } from "@/types/home";

/** FAQ: toggle between employer and professional questions, one answer open at a time. */
export function FaqSection({ content }: { content: FaqContent }) {
  const [audience, setAudience] = useState<Audience>("employer");
  const [open, setOpen] = useState("0");
  const items = content[audience];

  function change(next: Audience) {
    setAudience(next);
    setOpen("0");
  }
  const [safetyLead, ...safetyRest] = content.safety.split(". ");

  return (
    <section aria-labelledby="faq-title" className="bg-white pb-16 sm:pb-24">
      <Container className="grid items-start gap-12 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-[80px]">
        <div className="lg:sticky lg:top-28">
          <span id="faq-title" className="sr-only">
            {content.heading}
          </span>
          <Heading
            lines={[content.heading]}
            accent={false}
            className="text-section max-w-[420px]"
          />
          <p className="text-muted mt-5 mb-0 text-[17px] leading-[1.55]">{content.lead}</p>
          <AudienceToggle
            label="Show questions for"
            labels={["I’m Hiring", "I’m Looking for Work"]}
            value={audience}
            onChange={change}
            className="mt-6 max-w-[420px]"
          />
          {audience === "candidate" && (
            <p className="text-green border-yellow/60 bg-yellow/14 mt-5 mb-0 rounded-2xl border px-[18px] py-3.5 text-sm leading-[1.5]">
              <b>{safetyLead}.</b> {safetyRest.join(". ")}
            </p>
          )}
          <div className="bg-cream border-line mt-6 rounded-[22px] border p-6">
            <p className="text-green m-0 text-[17px] font-semibold">{content.help.title}</p>
            <p className="text-muted m-0 mt-1.5 mb-[18px] text-sm leading-[1.5]">
              {content.help.text}
            </p>
            <Button href={content.help.href} variant="green" size="sm">
              {content.help.cta}
            </Button>
          </div>
        </div>
        <Disclosure
          key={audience}
          value={open}
          onValueChange={setOpen}
          items={items.map((item, i) => ({
            value: String(i),
            trigger: (
              <span className="text-ink group-data-[state=open]:text-green flex-1 text-[18px] font-medium transition-all group-data-[state=open]:text-[20px] group-data-[state=open]:font-semibold">
                {item.question}
              </span>
            ),
            content: <p className="m-0">{item.answer}</p>,
          }))}
          itemClassName="border-b border-line"
          triggerClassName="py-6"
          markerClassName="text-green group-data-[state=open]:bg-green group-data-[state=open]:border-green group-data-[state=open]:text-yellow"
          bodyClassName="text-muted pb-[26px] pr-14 text-base leading-[1.65]"
        />
      </Container>
    </section>
  );
}
