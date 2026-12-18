"use client";

import * as Menu from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";

export interface DropdownItem {
  label: string;
  onSelect: () => void;
}

interface DropdownProps {
  /** The element that opens the menu. It must accept a ref and click handlers (a button). */
  trigger: ReactNode;
  items: DropdownItem[];
  align?: "start" | "end";
}

/** Action menu with arrow-key navigation and Escape to close, from Radix. */
export function Dropdown({ trigger, items, align = "start" }: DropdownProps) {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>{trigger}</Menu.Trigger>
      <Menu.Portal>
        <Menu.Content
          align={align}
          sideOffset={8}
          className="border-line z-50 min-w-[200px] rounded-2xl border bg-white p-1.5 shadow-[0_18px_40px_-22px_rgba(22,38,26,0.35)]"
        >
          {items.map((item) => (
            <Menu.Item
              key={item.label}
              onSelect={item.onSelect}
              className="data-[highlighted]:bg-cream data-[highlighted]:text-green cursor-pointer rounded-[10px] px-3 py-2.5 text-[15px] text-[#2E3B30] outline-none"
            >
              {item.label}
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
