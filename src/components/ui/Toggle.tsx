"use client";

import * as Switch from "@radix-ui/react-switch";
import { cn } from "@/lib/cn";

interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Accessible name, required because the switch has no visible text of its own. */
  label: string;
  className?: string;
}

/** On/off switch (billing toggle, settings). Built on Radix Switch for correct keyboard and ARIA. */
export function Toggle({ label, className, ...props }: ToggleProps) {
  return (
    <Switch.Root
      aria-label={label}
      className={cn(
        "bg-line focus-visible:ring-green/20 data-[state=checked]:bg-green relative h-7 w-[50px] cursor-pointer rounded-full transition-colors outline-none focus-visible:ring-4",
        className,
      )}
      {...props}
    >
      <Switch.Thumb className="data-[state=checked]:bg-yellow block size-[22px] translate-x-[3px] rounded-full bg-white shadow transition-transform duration-300 data-[state=checked]:translate-x-[25px]" />
    </Switch.Root>
  );
}
