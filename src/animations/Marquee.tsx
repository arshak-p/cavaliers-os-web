import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface MarqueeProps {
  items: ReactNode[];
  /** Seconds for one full loop. Reference: 40. */
  duration?: number;
  className?: string;
  /** Accessible name for the list; the duplicate copy is hidden from assistive tech. */
  label: string;
}

/**
 * Infinite marquee (reference: .marq). Pure CSS, so it stays a Server Component.
 * The list is rendered twice and translated by -50% for a seamless loop.
 */
export function Marquee({ items, duration = 40, className, label }: MarqueeProps) {
  return (
    <div className={cn("fx-marquee overflow-hidden", className)} role="group" aria-label={label}>
      <div className="fx-marquee-row" style={{ animationDuration: `${duration}s` }}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center gap-14" aria-hidden={copy === 1}>
            {items.map((item, i) => (
              <li key={i} className="flex items-center gap-14 whitespace-nowrap">
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
