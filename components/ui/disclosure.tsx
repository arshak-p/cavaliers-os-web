"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DisclosureItem {
  value: string;
  trigger: ReactNode;
  content: ReactNode;
}

interface DisclosureProps {
  items: DisclosureItem[];
  // Controlled open item
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  itemClassName?: string;
  triggerClassName?: string;
  // Classes for the plus/close circle
  markerClassName?: string;
  bodyClassName?: string;
}

// Styled, controlled single-open accordion
export const Disclosure = ({
  items,
  value,
  onValueChange,
  className,
  itemClassName,
  triggerClassName,
  markerClassName,
  bodyClassName,
}: DisclosureProps) => {
  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      value={value}
      onValueChange={onValueChange}
      className={className}
    >
      {items.map((item) => (
        <RadixAccordion.Item key={item.value} value={item.value} className={itemClassName}>
          <RadixAccordion.Header className="m-0">
            <RadixAccordion.Trigger
              className={cn(
                "group flex w-full cursor-pointer items-center gap-[18px] text-left outline-none",
                triggerClassName,
              )}
            >
              {item.trigger}
              <span aria-hidden="true" className={cn("pm", markerClassName)} />
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content forceMount className="acc-panel">
            <div>
              <div className={bodyClassName}>{item.content}</div>
            </div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
};
