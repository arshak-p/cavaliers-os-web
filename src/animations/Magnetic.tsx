"use client";

import { Slot } from "@radix-ui/react-slot";
import { useRef, type ReactNode } from "react";
import { useMagnetic } from "./useMagnetic";

/**
 * Makes its single child magnetic without adding a wrapper element:
 * `<Magnetic><a className="btn">...</a></Magnetic>`.
 */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useMagnetic(ref);
  return <Slot ref={ref}>{children}</Slot>;
}
