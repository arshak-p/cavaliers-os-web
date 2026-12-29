"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { CapabilitiesBlock as Data } from "@/types/page";
import { BlockHead, PageIcon } from "./shared";

// Product capabilities grouped by category, one category at a time
export const CapabilitiesBlock = ({ block }: { block: Data }) => {
  const [active, setActive] = useState(0);
  const tab = block.tabs[active];
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-9" />
      <div role="tablist" aria-label="Capability categories" className="mb-9 flex flex-wrap gap-2">
        {block.tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "cursor-pointer rounded-full border px-[18px] py-2.5 text-[14.5px] font-medium transition-[background,color] duration-350",
              i === active ? "bg-green border-green text-white" : "border-line text-green bg-white",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab && (
        <div
          key={tab.label}
          role="tabpanel"
          className="tpanel-in grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr]"
        >
          <div className="bg-green text-cream rounded-[26px] p-8 lg:sticky lg:top-[120px]">
            <PageIcon name={tab.icon} size={30} className="text-yellow" />
            <h3 className="mt-4 mb-0 text-[26px] font-semibold">{tab.title}</h3>
            <p className="mt-3 mb-0 leading-[1.6] text-[#C9D6C3]">{tab.text}</p>
            <p className="text-yellow mt-5 mb-0 text-sm font-semibold">{tab.count}</p>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {tab.items.map((it, i) => (
              <li
                key={it}
                className="border-line text-green flex items-center gap-2.5 rounded-full border bg-white py-2 pr-4 pl-2 text-[14.5px]"
              >
                <i className="bg-cream text-sage grid min-w-7 place-items-center rounded-full px-1.5 py-1 text-[11px] font-semibold not-italic">
                  {String(i + 1).padStart(2, "0")}
                </i>
                {it}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
