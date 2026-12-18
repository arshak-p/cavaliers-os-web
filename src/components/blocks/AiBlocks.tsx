"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type {
  AiPickerBlock,
  AiPlan,
  AiPlansBlock,
  AiTabsBlock,
  AllowancesBlock,
  ToolGridBlock,
} from "@/types/page";
import { BlockHead, PageIcon } from "./shared";

/** Grid of the individual AI tools in one category. */
export function ToolGrid({ block }: { block: ToolGridBlock }) {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-10" />
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {block.tools.map((t) => (
          <li
            key={t.label}
            className="border-line text-green flex items-center gap-3.5 rounded-2xl border bg-white px-[18px] py-4 text-[15.5px] font-medium"
          >
            <PageIcon name={t.icon} size={22} className="text-sage flex-none" />
            <span>{t.label}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Plan({ plan, yearly }: { plan: AiPlan; yearly: boolean }) {
  const [all, setAll] = useState(false);
  const dark = plan.popular;
  const hasExtra = plan.features.some((f) => f.extra);
  const price = yearly && plan.price.yearly ? plan.price.yearly : plan.price.monthly;
  const billed = plan.billed ? (yearly ? plan.billed.yearly : plan.billed.monthly) : null;
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-[26px] border p-[30px]",
        dark ? "bg-green border-green text-cream" : "border-line bg-white",
      )}
    >
      {plan.tag && (
        <span className="bg-yellow text-green absolute top-[22px] right-[22px] rounded-[14px] px-3 py-1.5 text-[12.5px] font-semibold">
          {plan.tag}
        </span>
      )}
      <div
        className={cn(
          "text-[15px] font-semibold tracking-[0.04em] uppercase",
          dark ? "text-yellow" : "text-sage",
        )}
      >
        {plan.name}
      </div>
      <div
        className={cn(
          "mt-[18px] flex items-end gap-1.5 text-[54px] leading-none font-semibold tracking-[-0.04em]",
          dark ? "text-white" : "text-green",
        )}
      >
        <b className="font-semibold">{price}</b>
        <small
          className={cn(
            "pb-2 text-[15px] font-normal tracking-normal",
            dark ? "text-[#C9D6C3]" : "text-muted",
          )}
        >
          {plan.price.note}
        </small>
      </div>
      {billed && (
        <p className={cn("m-0 mt-1.5 text-[13px]", dark ? "text-[#C9D6C3]" : "text-muted")}>
          {billed}
        </p>
      )}
      <p
        className={cn(
          "m-0 mt-3 text-[15px] leading-[1.55]",
          dark ? "text-[#C9D6C3]" : "text-muted",
        )}
      >
        {plan.desc}
      </p>
      {plan.uses && <p className="m-0 mt-4 text-sm font-semibold">{plan.uses}</p>}
      <ul className="m-0 mt-4 flex-1 list-none p-0">
        {plan.features.map((f) =>
          f.extra && !all ? null : (
            <li
              key={f.text}
              className={cn(
                "flex gap-2.5 py-1.5 text-[14.5px] leading-[1.45]",
                dark ? "text-[#E6EEE9]" : "text-[#2E3B30]",
              )}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={cn("mt-0.5 flex-none", dark ? "text-yellow" : "text-sage")}
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>{f.text}</span>
            </li>
          ),
        )}
      </ul>
      {hasExtra && plan.showAll && (
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll((v) => !v)}
          className="text-yellow mt-2 cursor-pointer self-start text-sm font-semibold underline"
        >
          {all ? "Show fewer tools" : plan.showAll}
        </button>
      )}
      {plan.footnote && (
        <p className={cn("m-0 mt-3 text-[13px]", dark ? "text-[#C9D6C3]" : "text-muted")}>
          {plan.footnote}
        </p>
      )}
      <Button
        href={plan.cta.href ?? "/contact"}
        variant={plan.cta.variant}
        className="mt-[26px] justify-between"
      >
        {plan.cta.label}
      </Button>
    </div>
  );
}

/** Three plans with a monthly and yearly switch, plus an upsell strip. */
export function AiPlans({ block }: { block: AiPlansBlock }) {
  const [yearly, setYearly] = useState(false);
  const hasYearly = block.plans.some((p) => p.price.yearly);
  return (
    <>
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <BlockHead header={block} tone={block.tone} />
        {hasYearly && (
          <div
            role="group"
            aria-label="Billing period"
            className="border-line bg-cream inline-flex self-start rounded-full border p-1.5"
          >
            {(
              [
                [false, "Monthly"],
                [true, "Yearly"],
              ] as const
            ).map(([val, label]) => (
              <button
                key={label}
                type="button"
                aria-pressed={yearly === val}
                onClick={() => setYearly(val)}
                className={cn(
                  "cursor-pointer rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors",
                  yearly === val ? "bg-green text-white" : "text-green",
                )}
              >
                {label}
                {val && <em className="text-yellow ml-1.5 text-xs not-italic">Save 20%</em>}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {block.plans.map((p) => (
          <Plan key={p.name} plan={p} yearly={yearly} />
        ))}
      </div>
      {block.strip && (
        <div className="bg-cream border-line mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border p-7 md:flex-row md:items-center">
          <div>
            <b className="text-green text-xl">{block.strip.title}</b>
            <p className="text-muted m-0 mt-1.5">{block.strip.text}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {block.strip.actions.map((a) => (
              <Button key={a.label} href={a.href} variant={a.variant}>
                {a.label}
              </Button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/** Six categories as picker cards; the chosen one shows its plans below. */
export function AiPicker({ block }: { block: AiPickerBlock }) {
  const [active, setActive] = useState(block.picks[0]?.id ?? "");
  const current = block.picks.find((p) => p.id === active);
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-10" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {block.picks.map((p) => {
          const on = p.id === active;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(p.id)}
              className={cn(
                "flex cursor-pointer flex-col items-start gap-2 rounded-[22px] border p-6 text-left transition-colors",
                on
                  ? "bg-green border-green text-cream"
                  : "border-line text-green hover:border-sage bg-white",
              )}
            >
              <span className="flex w-full items-center justify-between">
                <PageIcon name={p.icon} size={26} className={on ? "text-yellow" : "text-sage"} />
                <small className={on ? "text-yellow" : "text-sage"}>{p.num}</small>
              </span>
              <b className="text-[18px] font-semibold">{p.title}</b>
              <span
                className={cn("text-[14.5px] leading-[1.5]", on ? "text-[#C9D6C3]" : "text-muted")}
              >
                {p.text}
              </span>
              <em
                className={cn(
                  "text-[13px] font-semibold not-italic",
                  on ? "text-yellow" : "text-sage",
                )}
              >
                {p.note}
              </em>
            </button>
          );
        })}
      </div>
      {current?.plans && (
        <div id="plans" className="mt-14">
          <AiPlans block={current.plans} />
        </div>
      )}
    </>
  );
}

/** Every tool in the suite, one category at a time. */
export function AiTabs({ block }: { block: AiTabsBlock }) {
  const [active, setActive] = useState(block.tabs[0]?.id ?? "");
  const tab = block.tabs.find((t) => t.id === active);
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-8" />
      <div role="tablist" className="mb-8 flex flex-wrap gap-2">
        {block.tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={cn(
              "cursor-pointer rounded-full border px-[18px] py-2.5 text-[14.5px] font-medium transition-colors",
              t.id === active
                ? "bg-green border-green text-white"
                : "border-line text-green bg-white",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab && (
        <div role="tabpanel" className="border-line rounded-[26px] border bg-white p-7">
          <div className="mb-5 flex items-center justify-between">
            <b className="text-green text-[20px] font-semibold">{tab.title}</b>
            <span className="text-sage text-sm font-semibold">{tab.count}</span>
          </div>
          <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {tab.tools.map((t) => (
              <span key={t.label} className="text-ink flex items-start gap-2.5 text-[15px]">
                <PageIcon name={t.icon} size={18} className="text-sage mt-0.5 flex-none" />
                {t.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/** Numbered rules in a row, with a closing note. */
export function Allowances({ block }: { block: AllowancesBlock }) {
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-10" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {block.items.map((it) => (
          <div key={it.num} className="border-line rounded-[22px] border bg-white p-6">
            <span className="text-sage text-sm font-semibold">{it.num}</span>
            <b className="text-green mt-2 block text-[18px] font-semibold">{it.title}</b>
            <p className="text-muted m-0 mt-2 text-[14.5px] leading-[1.55]">{it.text}</p>
          </div>
        ))}
      </div>
      {block.note && <p className="text-muted mt-6 mb-0 text-[14.5px]">{block.note}</p>}
    </>
  );
}
