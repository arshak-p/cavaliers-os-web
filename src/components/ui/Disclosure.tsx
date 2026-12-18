"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface DisclosureItem {
  value: string;
  trigger: ReactNode;
  content: ReactNode;
}

interface DisclosureProps {
  items: DisclosureItem[];
  /** Controlled open item. An empty string means everything is closed. */
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  itemClassName?: string;
  triggerClassName?: string;
  /** Classes for the plus/close circle. Open state styling uses group-data-[state=open]. */
  markerClassName?: string;
  bodyClassName?: string;
}

/**
 * Styled, controlled single-open accordion. Radix handles roles, keyboard and ARIA; the panel height
 * animates with grid rows (.acc-panel) and the marker (.pm) rotates into a close icon when open.
 */
export function Disclosure({
  items,
  value,
  onValueChange,
  className,
  itemClassName,
  triggerClassName,
  markerClassName,
  bodyClassName,
}: DisclosureProps) {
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
}
