"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  // Reveal the children one after another instead of the wrapper
  stagger?: boolean;
}

// Wrapper that fades its content up when scrolled into view
export const Reveal = ({ children, as: Tag = "div", className, stagger = false }: RevealProps) => {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, { stagger });
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
};
