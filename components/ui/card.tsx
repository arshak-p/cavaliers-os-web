import type { ReactNode } from "react";
import { Spotlight } from "@/components/animations/spotlight";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  // Pointer-following glow on hover (pointer-fine devices only)
  spotlight?: boolean;
  // Also tilt in 3D toward the pointer
  tilt?: boolean;
}

// Content card: white, bordered, rounded
export const Card = ({ children, className, spotlight = false, tilt = false }: CardProps) => {
  const card = (
    <div className={cn("fx-card border-line rounded-[26px] border bg-white p-[30px]", className)}>
      {children}
    </div>
  );
  return spotlight || tilt ? <Spotlight tilt={tilt}>{card}</Spotlight> : card;
};
