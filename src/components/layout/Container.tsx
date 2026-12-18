import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Centres content at the site width (1240px) with 24px side gutters (reference: .wrap). */
export function Container({
  children,
  as: Tag = "div",
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  return (
    <Tag className={cn("relative mx-auto w-[min(var(--w),calc(100%-48px))]", className)}>
      {children}
    </Tag>
  );
}
