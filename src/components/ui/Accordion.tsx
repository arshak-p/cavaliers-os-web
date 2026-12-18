"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  value: string;
  question: string;
  answer: ReactNode;
}

/**
 * One-open-at-a-time accordion (reference: .acc). Height animates with the grid-rows technique,
 * and the plus icon rotates. Closed panels are not focusable (see .acc-panel in effects.css).
 */
export function Accordion({
  items,
  defaultValue,
  className,
}: {
  items: AccordionItem[];
  defaultValue?: string;
  className?: string;
}) {
  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={className}
    >
      {items.map((item) => (
        <RadixAccordion.Item key={item.value} value={item.value} className="border-line border-b">
          <RadixAccordion.Header className="m-0">
            <RadixAccordion.Trigger className="group text-green focus-visible:ring-green flex w-full cursor-pointer items-center justify-between gap-5 py-6 text-left text-[19px] font-semibold outline-none focus-visible:ring-2">
              {item.question}
              <span
                aria-hidden="true"
                className="acc-pm border-green relative size-9 flex-none rounded-full border-[1.5px] transition-[background,transform] duration-500"
              />
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content forceMount className="acc-panel">
            <div>
              <div className={cn("text-muted pr-[60px] pb-[26px] text-base leading-[1.65]")}>
                {item.answer}
              </div>
            </div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}
