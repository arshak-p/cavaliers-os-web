import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "green" | "yellow" | "cream" | "outline";

const tones: Record<Tone, string> = {
  green: "bg-green text-white",
  yellow: "bg-yellow text-green",
  cream: "bg-cream text-green border border-line",
  outline: "border border-green text-green",
};

// Small status label
export const Badge = ({
  children,
  tone = "cream",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
};
