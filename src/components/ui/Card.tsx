import type { ReactNode } from "react";
import { Spotlight } from "@/animations/Spotlight";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Pointer-following glow on hover (pointer-fine devices only). */
  spotlight?: boolean;
  /** Also tilt in 3D toward the pointer. */
  tilt?: boolean;
}

/** Content card: white, bordered, rounded (reference: .card). Server Component unless `spotlight` is set. */
export function Card({ children, className, spotlight = false, tilt = false }: CardProps) {
  const card = (
    <div className={cn("fx-card border-line rounded-[26px] border bg-white p-[30px]", className)}>
      {children}
    </div>
  );
  return spotlight || tilt ? <Spotlight tilt={tilt}>{card}</Spotlight> : card;
}
