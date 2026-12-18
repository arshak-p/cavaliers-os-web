"use client";

import * as RadixTabs from "@radix-ui/react-tabs";
import { useEffect, useState, type ReactNode } from "react";

export interface TabItem {
  value: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  items: TabItem[];
  defaultValue?: string;
  /** Advance to the next tab every N milliseconds until the visitor picks one (reference: data-auto, 6500). */
  autoAdvanceMs?: number;
  className?: string;
}

/** Pill tab bar (reference: .tabs). Keyboard arrows, roles and focus come from Radix. */
export function Tabs({ items, defaultValue, autoAdvanceMs, className }: TabsProps) {
  const [value, setValue] = useState(defaultValue ?? items[0]?.value ?? "");
  const [auto, setAuto] = useState(Boolean(autoAdvanceMs));

  useEffect(() => {
    if (!auto || !autoAdvanceMs) return;
    const id = window.setInterval(() => {
      setValue((current) => {
        const i = items.findIndex((t) => t.value === current);
        return items[(i + 1) % items.length].value;
      });
    }, autoAdvanceMs);
    return () => window.clearInterval(id);
  }, [auto, autoAdvanceMs, items]);

  return (
    <RadixTabs.Root
      value={value}
      onValueChange={(v) => {
        setAuto(false);
        setValue(v);
      }}
      className={className}
    >
      <RadixTabs.List className="border-line bg-cream relative inline-flex flex-wrap gap-1 rounded-[30px] border p-1.5">
        {items.map((t) => (
          <RadixTabs.Trigger
            key={t.value}
            value={t.value}
            className="text-green focus-visible:ring-green data-[state=active]:bg-green cursor-pointer rounded-3xl px-5 py-3 text-[15px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 data-[state=active]:font-semibold data-[state=active]:text-white"
          >
            {t.label}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {items.map((t) => (
        <RadixTabs.Content key={t.value} value={t.value} className="mt-8 outline-none">
          {t.content}
        </RadixTabs.Content>
      ))}
    </RadixTabs.Root>
  );
}
