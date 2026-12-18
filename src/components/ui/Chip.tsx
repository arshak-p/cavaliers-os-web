import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Cream pill with a yellow dot (reference: .chip). */
export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "border-line bg-cream text-green before:bg-yellow inline-flex items-center gap-2 rounded-[20px] border px-3.5 py-2 text-[13.5px] font-medium before:size-1.5 before:rounded-sm before:content-['']",
        className,
      )}
    >
      {children}
    </span>
  );
}
