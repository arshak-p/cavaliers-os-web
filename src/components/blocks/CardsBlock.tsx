import { BillingScope, PlanPrice } from "./Billing";
import Link from "next/link";
import { Reveal } from "@/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { CardItem, CardsBlock as CardsData } from "@/types/page";
import { BlockHead, PageIcon, RichText } from "./shared";

const checkPath = "M20 6 9 17l-5-5";

function Check({ light }: { light?: boolean }) {
  return (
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
      className={cn("mt-0.5 flex-none", light ? "text-yellow" : "text-sage")}
    >
      <path d={checkPath} />
    </svg>
  );
}

/** Plan card: name, price, bullet list and a button. The featured plan is solid green. */
function PlanCard({ card }: { card: CardItem }) {
  const dark = card.featured;
  return (
    <div
      className={cn(
        "group border-line relative flex flex-col overflow-hidden rounded-[20px] border px-[30px] py-8",
        dark ? "bg-green border-green" : "bg-white",
      )}
    >
      <span
        aria-hidden="true"
        className="bg-yellow absolute top-0 left-0 h-1 w-full origin-left scale-x-0 transition-transform duration-[600ms] group-hover:scale-x-100"
      />
      {card.tag && (
        <span className="bg-yellow text-green absolute top-[22px] right-[22px] rounded-[14px] px-3 py-1.5 text-[12.5px] font-semibold">
          {card.tag}
        </span>
      )}
      <div
        className={cn(
          "text-[15px] font-semibold tracking-[0.04em] uppercase",
          dark ? "text-yellow" : "text-sage",
        )}
      >
        {card.title}
      </div>
      {card.sub && (
        <p
          className={cn("m-0 mt-2 text-[15.5px] font-semibold", dark ? "text-cream" : "text-green")}
        >
          {card.sub}
        </p>
      )}
      {card.price && (
        <div
          className={cn(
            "mt-[18px] flex items-end gap-1.5 text-[54px] leading-none font-semibold tracking-[-0.04em]",
            dark ? "text-white" : "text-green",
          )}
        >
          <PlanPrice monthly={card.price.amount} yearly={card.price.yearly} />
          <small
            className={cn(
              "pb-2 text-[15px] font-normal tracking-normal",
              dark ? "text-[#C9D6C3]" : "text-muted",
            )}
          >
            {card.price.note}
          </small>
        </div>
      )}
      {card.text && (
        <p
          className={cn(
            "m-0 mt-3 min-h-0 text-[15px] leading-[1.55]",
            dark ? "text-[#C9D6C3]" : "text-muted",
          )}
        >
          <RichText text={card.text} />
        </p>
      )}
      {card.list && (
        <ul className="m-0 mt-[18px] flex-1 list-none p-0">
          {card.list.map((li) => (
            <li
              key={li}
              className={cn(
                "flex gap-2.5 py-1.5 text-[14.5px] leading-[1.45]",
                dark ? "text-[#E6EEE9]" : "text-[#2E3B30]",
              )}
            >
              <Check light={dark} />
              {li}
            </li>
          ))}
        </ul>
      )}
      {card.action && (
        <Button
          href={card.action.href}
          variant={card.action.variant}
          className="mt-[26px] justify-between"
        >
          {card.action.label}
        </Button>
      )}
    </div>
  );
}

function BasicCard({ card, tone }: { card: CardItem; tone: CardsData["tone"] }) {
  const onGreen = tone === "green";
  return (
    <div
      className={cn(
        "group border-line relative isolate flex h-full flex-col overflow-hidden rounded-[20px] border px-[30px] py-8 transition-colors duration-500",
        onGreen
          ? "border-cream/16 bg-white/5"
          : tone === "cream"
            ? "bg-white"
            : "border-[#EEE9D6] bg-[#FBF9F1]",
        "hover:border-green",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-[600ms] ease-[cubic-bezier(.65,0,.35,1)] group-hover:scale-y-100",
          onGreen ? "bg-yellow" : "bg-green",
        )}
      />
      {(card.kicker || card.icon) && (
        <div className="mb-[22px] flex items-center justify-between">
          {card.icon ? (
            <PageIcon
              name={card.icon}
              className={cn(
                "transition-colors duration-500 group-hover:-translate-y-0.5",
                onGreen
                  ? "text-yellow group-hover:text-green"
                  : "text-sage group-hover:text-yellow",
              )}
            />
          ) : (
            <span />
          )}
          {card.kicker && (
            <span
              className={cn(
                "text-[13px] font-semibold tracking-[0.06em] transition-colors",
                onGreen
                  ? "text-yellow group-hover:text-green"
                  : "text-sage group-hover:text-yellow",
              )}
            >
              {card.kicker}
            </span>
          )}
        </div>
      )}
      {card.num && (
        <div className="group-hover:text-yellow mb-[18px] font-mono text-sm tracking-[0.04em] text-[#9AAA92] transition-colors">
          {card.num}
        </div>
      )}
      {card.title && (
        <h3
          className={cn(
            "m-0 text-[21px] leading-[1.25] font-semibold tracking-[-0.015em] transition-colors duration-500",
            onGreen ? "text-cream group-hover:text-green" : "text-green group-hover:text-cream",
          )}
        >
          {card.title}
        </h3>
      )}
      {card.sub && (
        <p
          className={cn(
            "m-0 mt-2 text-[15.5px] font-semibold transition-colors duration-500",
            onGreen ? "text-cream group-hover:text-green" : "text-green group-hover:text-cream",
          )}
        >
          {card.sub}
        </p>
      )}
      {card.text && (
        <p
          className={cn(
            "m-0 mt-2.5 text-[15px] leading-[1.6] transition-colors duration-500",
            onGreen
              ? "text-[#C9D6C3] group-hover:text-[#2E3B30]"
              : "text-muted group-hover:text-[#C9D6C3]",
          )}
        >
          <RichText text={card.text} />
        </p>
      )}
      {card.list && (
        <ul className="m-0 mt-[18px] list-none p-0">
          {card.list.map((li) => (
            <li
              key={li}
              className={cn(
                "flex gap-2.5 py-1.5 text-[14.5px] leading-[1.45] transition-colors duration-500",
                onGreen
                  ? "text-[#E4EBDF] group-hover:text-[#2E3B30]"
                  : "text-[#2E3B30] group-hover:text-[#C9D6C3]",
              )}
            >
              <Check light={onGreen} />
              {li}
            </li>
          ))}
        </ul>
      )}
      {card.link && (
        <Link
          href={card.link.href}
          className={cn(
            "border-yellow mt-[22px] inline-flex w-fit items-center gap-2 border-b-[1.5px] pb-[3px] text-[15px] font-semibold transition-colors duration-500",
            onGreen ? "text-cream group-hover:text-green" : "text-green group-hover:text-cream",
          )}
        >
          {card.link.label}
        </Link>
      )}
      {card.action && (
        <Button
          href={card.action.href}
          variant={card.action.variant}
          className="mt-[26px] self-start"
        >
          {card.action.label}
        </Button>
      )}
    </div>
  );
}

const columnClass = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
} as const;

const spanClass: Record<number, string> = {
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
};

/** Grid or bento of cards. Cards with a price are pricing plans. */
export function CardsBlock({ block }: { block: CardsData }) {
  const bento = block.layout === "bento";
  const grid = (
    <Reveal
      stagger
      className={cn(
        "grid gap-5",
        bento ? "md:grid-cols-2 lg:grid-cols-6" : columnClass[block.columns],
      )}
    >
      {block.cards.map((card, i) => (
        <div
          key={(card.title ?? "") + i}
          className={cn("min-w-0", bento && (spanClass[card.span ?? 2] ?? "lg:col-span-2"))}
        >
          {card.price || card.featured ? (
            <PlanCard card={card} />
          ) : (
            <BasicCard card={card} tone={block.tone} />
          )}
        </div>
      ))}
    </Reveal>
  );
  return (
    <>
      <BlockHead header={block} tone={block.tone} className="mb-14" withActions />
      {block.billing ? <BillingScope>{grid}</BillingScope> : grid}
    </>
  );
}
