"use client";

import { Slot } from "@radix-ui/react-slot";
import { useRef, type ReactNode } from "react";
import { useSpotlight } from "@/hooks/use-spotlight";

// Adds the pointer-following glow (and optional 3D tilt) to its single child element
export const Spotlight = ({ children, tilt = false }: { children: ReactNode; tilt?: boolean }) => {
  const ref = useRef<HTMLElement>(null);
  useSpotlight(ref, { tilt });
  return <Slot ref={ref}>{children}</Slot>;
};
