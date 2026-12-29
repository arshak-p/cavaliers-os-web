"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { leadsApi } from "@/lib/api/endpoints/leads";
import type { PackageBuilderBlock } from "@/types/page";
import { SelectMenu } from "@/components/ui/select-menu";

// Pick an organisation type, size and solutions, then request a custom quote
export const PackageBuilder = ({ block, slug }: { block: PackageBuilderBlock; slug: string }) => {
  const { toast } = useToast();
  const [type, setType] = useState(
    block.types.find((t) => t.selected)?.label ?? block.types[0]?.label ?? "",
  );
  const [size, setSize] = useState(
    block.sizes.find((s) => s.selected)?.label ?? block.sizes[0]?.label ?? "",
  );
  const [picked, setPicked] = useState<string[]>(
    block.solutions.filter((s) => s.checked).map((s) => s.label),
  );
  const [sending, setSending] = useState(false);

  const toggle = (label: string) =>
    setPicked((p) => (p.includes(label) ? p.filter((x) => x !== label) : [...p, label]));

  async function request() {
    setSending(true);
    const res = await leadsApi.submitInquiry(slug, {
      organisation: type,
      size,
      solutions: picked.join(", "),
    });
    setSending(false);
    toast(res.ok ? "Request sent. We’ll confirm pricing for your package." : res.message);
  }

  return (
    <div className="bg-cream border-line grid grid-cols-1 gap-10 rounded-[32px] border p-5 *:min-w-0 sm:p-8 lg:grid-cols-[1.3fr_.7fr] lg:p-12">
      <div>
        <p className="text-sage m-0 text-[12.5px] font-semibold tracking-[0.14em] uppercase">
          {block.eyebrow}
        </p>
        <h2 className="text-green text-title mt-3 mb-0">{block.title}</h2>
        <p className="text-lead text-muted mt-4 mb-0 max-w-[600px]">{block.lead}</p>

        <fieldset className="m-0 mt-8 border-0 p-0">
          <legend className="text-green mb-3 text-sm font-semibold">{block.typeLabel}</legend>
          <div className="flex flex-wrap gap-2.5">
            {block.types.map((t) => (
              <button
                key={t.label}
                type="button"
                aria-pressed={type === t.label}
                onClick={() => setType(t.label)}
                className={cn(
                  "cursor-pointer rounded-full border px-5 py-2.5 text-[15px] font-medium transition-colors",
                  type === t.label
                    ? "bg-green border-green text-white"
                    : "border-line text-green bg-white",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-7">
          <label htmlFor="pkg-size" className="text-green mb-3 block text-sm font-semibold">
            {block.sizeLabel}
          </label>
          <SelectMenu
            id="pkg-size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="border-line text-green rounded-2xl border bg-white px-5 py-3"
          >
            {block.sizes.map((s) => (
              <option key={s.label}>{s.label}</option>
            ))}
          </SelectMenu>
        </div>

        <fieldset className="m-0 mt-7 border-0 p-0">
          <legend className="text-green mb-3 text-sm font-semibold">{block.solutionsLabel}</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {block.solutions.map((s) => {
              const on = picked.includes(s.label);
              return (
                <label
                  key={s.label}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 py-3 text-[15px]",
                    on ? "border-green text-green" : "border-line text-ink",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => toggle(s.label)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-5 flex-none place-items-center rounded-md border",
                      on ? "bg-green border-green text-white" : "border-line",
                    )}
                  >
                    {on && (
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    )}
                  </span>
                  {s.label}
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="bg-green text-cream h-fit rounded-[26px] p-7 lg:sticky lg:top-[120px]">
        <small className="text-yellow text-xs font-semibold tracking-[0.1em] uppercase">
          {block.summary.title}
        </small>
        <b className="mt-2 block text-[20px] font-semibold">
          {type} · {size} job seekers
        </b>
        <span className="mt-1 block text-sm text-[#C9D6C3]" aria-live="polite">
          {picked.length} solutions selected
        </span>
        <ul className="m-0 mt-4 grid list-none gap-1.5 p-0 text-[14.5px]">
          {picked.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <Button
          variant="yellow"
          className="mt-6 w-full justify-between"
          onClick={request}
          disabled={sending}
        >
          {block.summary.submit}
        </Button>
        <p className="mt-3 mb-0 text-[13px] text-[#C9D6C3]">{block.summary.note}</p>
      </div>
    </div>
  );
};
