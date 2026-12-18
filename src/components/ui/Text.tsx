import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TextProps {
  children: ReactNode;
  /** "lead" is the large intro paragraph (reference: .lead). */
  variant?: "lead" | "body" | "small";
  className?: string;
}

const variants = {
  lead: "text-lead max-w-[640px] text-muted",
  body: "text-base leading-[1.65] text-muted",
  small: "text-sm leading-[1.5] text-muted",
} as const;

export function Text({ children, variant = "body", className }: TextProps) {
  return <p className={cn("m-0", variants[variant], className)}>{children}</p>;
}
