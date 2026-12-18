import { SplitReveal } from "@/animations/SplitReveal";
import { cn } from "@/lib/cn";
import { splitWords, warnOnFullStop } from "./heading.logic";

interface HeadingProps {
  as?: "h1" | "h2" | "h3";
  size?: "display" | "title";
  /** One string per line. Lines after the first are brand yellow when `accent` is on. */
  lines: string[];
  accent?: boolean;
  tone?: "green" | "cream";
  /** "scroll" plays when scrolled into view, "immediate" plays on load (hero), false renders static. */
  reveal?: "scroll" | "immediate" | false;
  className?: string;
}

const sizeClass = {
  display: "text-display",
  title: "text-title",
} as const;

/**
 * The site heading: tracked-tight, semibold, green. Words are wrapped for the slide-up reveal.
 * Content rules: no full stops, and the second line is yellow (#EDAC26), never sage green.
 */
export function Heading({
  as: Tag = "h2",
  size = "title",
  lines,
  accent = true,
  tone = "green",
  reveal = "scroll",
  className,
}: HeadingProps) {
  warnOnFullStop(lines);
  const heading = (
    <Tag
      className={cn(
        "m-0 font-semibold",
        sizeClass[size],
        tone === "green" ? "text-green" : "text-cream",
        className,
      )}
    >
      {lines.map((line, i) => (
        <span key={i} className={cn("block", accent && i > 0 && "text-yellow")}>
          {splitWords(line).map((part, j) =>
            part.type === "space" ? (
              " "
            ) : (
              <span key={j} className="w">
                <i className={part.accent ? "text-yellow" : undefined}>{part.text}</i>
              </span>
            ),
          )}
        </span>
      ))}
    </Tag>
  );
  return reveal ? <SplitReveal immediate={reveal === "immediate"}>{heading}</SplitReveal> : heading;
}
