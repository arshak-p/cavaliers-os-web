"use client";

import { useState } from "react";
import { Disclosure } from "@/components/ui/Disclosure";
import { RichText } from "./shared";

/** Question and answer list with one answer open at a time (reference: .acc). */
export function FaqList({ items }: { items: { q: string; a: string[] }[] }) {
  const [open, setOpen] = useState("0");
  return (
    <Disclosure
      value={open}
      onValueChange={setOpen}
      className="border-line border-t"
      itemClassName="border-b border-line"
      triggerClassName="justify-between gap-5 py-6 text-[19px] font-semibold text-green"
      bodyClassName="pr-[60px] pb-[26px] text-base leading-[1.65] text-muted"
      items={items.map((it, i) => ({
        value: String(i),
        trigger: <span className="flex-1">{it.q}</span>,
        content: it.a.map((p, j) => (
          <p key={j} className="m-0">
            <RichText text={p} />
          </p>
        )),
      }))}
    />
  );
}
