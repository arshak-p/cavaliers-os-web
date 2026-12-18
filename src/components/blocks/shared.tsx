import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ShapeIcon } from "@/components/ui/Icon";
import { pageIconShapes } from "@/content/pageIcons";
import { cn } from "@/lib/cn";
import type { Action, BlockHeader, Tone } from "@/types/page";

/** Page icon by key. Renders nothing for an unknown key. */
export function PageIcon({
  name,
  size = 26,
  className,
}: {
  name?: string;
  size?: number;
  className?: string;
}) {
  const shapes = name ? pageIconShapes[name] : undefined;
  if (!shapes) return null;
  return <ShapeIcon shapes={shapes} size={size} className={className} />;
}

/** Bold markers (**text**) in body copy. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((chunk, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold">
            {chunk}
          </strong>
        ) : (
          chunk
        ),
      )}
    </>
  );
}

export const sectionClass: Record<Tone, string> = {
  white: "bg-white",
  cream: "bg-cream",
  green: "bg-green text-cream",
};

/** Row of buttons. `external` hrefs and in-page anchors are handled by Button. */
export function Actions({
  actions,
  center,
  className,
}: {
  actions: Action[];
  center?: boolean;
  className?: string;
}) {
  if (!actions.length) return null;
  return (
    <div className={cn("mt-[34px] flex flex-wrap gap-3", center && "justify-center", className)}>
      {actions.map((a) => (
        <Button key={a.label + a.href} href={a.href} variant={a.variant} magnetic>
          {a.label}
        </Button>
      ))}
    </div>
  );
}

/** Eyebrow, title, lead and buttons that open most sections. */
export function BlockHead({
  header,
  tone,
  as = "h2",
  className,
  withActions = false,
}: {
  header: BlockHeader;
  tone: Tone;
  as?: "h1" | "h2";
  className?: string;
  withActions?: boolean;
}) {
  const center = header.align === "center";
  const dark = tone === "green";
  if (!header.title && !header.eyebrow && !header.lead) return null;
  return (
    <div className={cn(center && "text-center", className)}>
      {header.eyebrow && (
        <Eyebrow className={dark ? "text-yellow" : undefined}>{header.eyebrow}</Eyebrow>
      )}
      {header.title && (
        <Heading
          as={as}
          lines={[header.title]}
          accent={false}
          tone={dark ? "cream" : "green"}
          className={cn("text-title", center ? "mx-auto max-w-[900px]" : "max-w-[720px]")}
        />
      )}
      {header.lead?.map((l, i) => (
        <p
          key={i}
          className={cn(
            "text-lead mt-[18px] mb-0 max-w-[640px]",
            dark ? "text-[#C9D6C3]" : "text-muted",
            center && "mx-auto",
          )}
        >
          <RichText text={l} />
        </p>
      ))}
      {withActions && header.actions && <Actions actions={header.actions} center={center} />}
    </div>
  );
}

export function TextLinkArrow({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="text-green border-yellow mt-[22px] inline-flex items-center gap-2 border-b-[1.5px] pb-[3px] text-[15px] font-semibold"
    >
      {children}
    </Link>
  );
}
