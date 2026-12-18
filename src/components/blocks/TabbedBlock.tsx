"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Tab strip over panels. The panel content is rendered on the server and passed in. */
export function TabbedBlock({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="tablist" className="mb-12 flex flex-wrap justify-center gap-2">
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "cursor-pointer rounded-full border px-6 py-3 text-[15.5px] font-medium transition-colors",
              i === active ? "bg-green border-green text-white" : "border-line text-green bg-white",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">{tabs[active]?.content}</div>
    </div>
  );
}
