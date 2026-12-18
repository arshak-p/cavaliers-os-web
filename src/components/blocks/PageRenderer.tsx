import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";
import type { PageBlock, PageContent, Tone } from "@/types/page";
import { AiPicker, AiPlans, AiTabs, Allowances, ToolGrid } from "./AiBlocks";
import { Band, Ecosystem, Mission, Spotlight } from "./HrBlocks";
import { Journey, ProductTabs, Tiers } from "./HrClient";
import { TalentShowcase } from "./TalentShowcase";
import { FaqHub } from "./FaqHub";
import { Stories } from "./StoriesBlock";
import { TabbedBlock } from "./TabbedBlock";
import { CapabilitiesBlock } from "./CapabilitiesBlock";
import { PackageBuilder } from "./PackageBuilder";
import { DirectoryBlock } from "./DirectoryBlock";
import { CardsBlock } from "./CardsBlock";
import { HeroBlock } from "./HeroBlock";
import {
  Cta,
  DataTable,
  GlanceGrid,
  Jobs,
  Legal,
  MarqueeStrip,
  Note,
  Pipeline,
  Statement,
  Stats,
} from "./MiscBlocks";
import { FreelanceBoardSection } from "@/components/boards/FreelanceBoardSection";
import { LayoutBehaviours } from "./LayoutBehaviours";
import { LayoutRenderer } from "./LayoutRenderer";
import { SplitBlock } from "./SplitBlock";
import { StepsBlock } from "./StepsBlock";
import { sectionClass } from "./shared";

function toneOf(block: PageBlock | undefined): Tone | "free" {
  if (!block) return "free";
  if (
    block.type === "hero" ||
    block.type === "marquee" ||
    block.type === "note" ||
    block.type === "layout" ||
    block.type === "freelanceBoard"
  )
    return "free";
  if (block.type === "cta") return "white";
  if (block.type === "legal") return "white";
  return block.tone;
}

/**
 * Vertical rhythm from the reference (.sec): 96px padding, 64px for the closing call to action.
 * Two white sections, two cream sections, or a section after a dark one share one gap.
 */
function padTop(block: PageBlock, prev: PageBlock | undefined): string {
  if (block.type === "cta") return "pt-16";
  const tone = toneOf(block);
  const before = toneOf(prev);
  if (before === "free") return prev?.type === "hero" ? "pt-8" : "pt-24";
  if (tone === "green") return "pt-0";
  if (tone === before) return "pt-0";
  return "pt-24";
}

function renderBody(block: PageBlock, slug: string) {
  switch (block.type) {
    case "cards":
      return <CardsBlock block={block} />;
    case "steps":
      return <StepsBlock block={block} />;
    case "split":
      return <SplitBlock block={block} slug={slug} />;
    case "statement":
      return <Statement block={block} />;
    case "stats":
      return <Stats block={block} />;
    case "talentShowcase":
      return <TalentShowcase block={block} />;
    case "spotlight":
      return <Spotlight block={block} />;
    case "productTabs":
      return <ProductTabs block={block} />;
    case "journey":
      return <Journey block={block} />;
    case "ecosystem":
      return <Ecosystem block={block} />;
    case "band":
      return <Band block={block} />;
    case "mission":
      return <Mission block={block} />;
    case "tiers":
      return <Tiers block={block} />;
    case "faqHub":
      return <FaqHub block={block} />;
    case "stories":
      return <Stories block={block} />;
    case "tabbed":
      return (
        <TabbedBlock
          tabs={block.tabs.map((t) => ({
            label: t.label,
            content: (
              <div className="grid gap-24">
                {t.blocks.map((b, i) => (
                  <div key={`${b.type}-${i}`}>{renderBody(b, slug)}</div>
                ))}
              </div>
            ),
          }))}
        />
      );
    case "directory":
      return <DirectoryBlock spec={block.spec} />;
    case "glance":
      return <GlanceGrid block={block} />;
    case "aiPicker":
      return <AiPicker block={block} />;
    case "aiTabs":
      return <AiTabs block={block} />;
    case "allowances":
      return <Allowances block={block} />;
    case "capabilities":
      return <CapabilitiesBlock block={block} />;
    case "packageBuilder":
      return <PackageBuilder block={block} slug={slug} />;
    case "tools":
      return <ToolGrid block={block} />;
    case "aiPlans":
      return <AiPlans block={block} />;
    case "table":
      return <DataTable block={block} />;
    case "jobs":
      return <Jobs block={block} />;
    case "pipeline":
      return <Pipeline block={block} />;
    case "cta":
      return <Cta block={block} />;
    case "legal":
      return <Legal block={block} />;
    default:
      return null;
  }
}

/** Renders a page's blocks in order. Hero, marquee and note sit outside the padded sections. */
export function PageRenderer({ page }: { page: PageContent }) {
  return (
    <>
      {page.blocks.some((b) => b.type === "layout") && <LayoutBehaviours />}
      {page.blocks.map((block, i) => {
        const key = `${block.type}-${i}`;
        if (block.type === "hero") return <HeroBlock key={key} block={block} />;
        if (block.type === "marquee") return <MarqueeStrip key={key} block={block} />;
        if (block.type === "note") return <Note key={key} block={block} />;
        if (block.type === "layout")
          return (
            <div key={key} data-board className="contents">
              <LayoutRenderer node={block.node} />
            </div>
          );
        if (block.type === "freelanceBoard")
          return (
            <div key={key} data-board className="contents">
              <FreelanceBoardSection block={block} />
            </div>
          );
        const prev = page.blocks[i - 1];
        const tone = toneOf(block);
        const id = "id" in block ? block.id : undefined;
        return (
          <section
            key={key}
            id={id}
            className={cn(
              "pb-24",
              block.type === "cta" && "pb-16",
              tone !== "free" && sectionClass[tone],
              padTop(block, prev),
            )}
          >
            <Container>{renderBody(block, page.slug)}</Container>
          </section>
        );
      })}
    </>
  );
}
