import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

interface SectionProps {
  children: ReactNode;
  /** Tighter vertical padding (reference: .sec.tight). */
  tight?: boolean;
  tone?: "white" | "cream" | "green" | "dark";
  id?: string;
  className?: string;
  /** Accessible name when the section has no visible heading to point to. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

const tones = {
  white: "bg-white",
  cream: "bg-cream",
  green: "bg-green text-cream",
  dark: "bg-[#0A0A0A] text-white",
} as const;

/** Page section with the standard vertical rhythm: 96px (64px tight, 64px on mobile). */
export function Section({
  children,
  tight = false,
  tone = "white",
  id,
  className,
  ...aria
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(tones[tone], tight ? "py-16" : "py-16 sm:py-24", className)}
      {...aria}
    >
      <Container>{children}</Container>
    </section>
  );
}
