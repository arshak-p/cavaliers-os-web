"use client";

import { Slot } from "@radix-ui/react-slot";
import { useRef, type ReactNode } from "react";
import { useParallax } from "@/hooks/use-parallax";

// Moves its single child (an image) slowly against the scroll, inside its overflow-hidden parent
export const Parallax = ({ children, amount = 6 }: { children: ReactNode; amount?: number }) => {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref, amount);
  return <Slot ref={ref}>{children}</Slot>;
};
