import Link from "next/link";
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DashIcon, type DashIconName } from "./icons";

const PILL_TONE: Record<string, string> = {
  Interview: "d",
  Shortlisted: "g",
  Viewed: "b",
  Submitted: "",
  Declined: "r",
  New: "y",
  Open: "g",
  Interviewing: "y",
  Hired: "d",
  Draft: "",
};

/** Status label. `tone` overrides the colour; otherwise it follows the status. */
export function Pill({ status, label, tone }: { status?: string; label?: string; tone?: string }) {
  const colour = tone ?? (status ? (PILL_TONE[status] ?? "") : "");
  return <span className={cn("pill", colour)}>{label ?? status}</span>;
}

type ButtonTone = "primary" | "outline" | "yellow" | "ghost";
const BUTTON_CLASS: Record<ButtonTone, string> = {
  primary: "",
  outline: "o",
  yellow: "y",
  ghost: "gh",
};

interface BtProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone;
  small?: boolean;
}

/** Dashboard button. */
export function Bt({ tone = "primary", small, className, type = "button", ...rest }: BtProps) {
  return (
    <button
      type={type}
      className={cn("bt", BUTTON_CLASS[tone], small && "sm", className)}
      {...rest}
    />
  );
}

interface BtLinkProps {
  href: string;
  tone?: ButtonTone;
  small?: boolean;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function BtLink({
  href,
  tone = "primary",
  small,
  children,
  className,
  onClick,
}: BtLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn("bt", BUTTON_CLASS[tone], small && "sm", className)}
    >
      {children}
    </Link>
  );
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

/** Round photo, or the person's initials when there is no photo. */
export function Avatar({
  name,
  image,
  large,
  square,
}: {
  name: string;
  image?: string;
  large?: boolean;
  square?: boolean;
}) {
  const style: CSSProperties | undefined = square ? { borderRadius: 12 } : undefined;
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element -- small static photos, sized by CSS
    return <img className={cn("av", large && "lg")} src={image} alt="" style={style} />;
  }
  return (
    <span className={cn("av", large && "lg")} style={style}>
      {initials(name)}
    </span>
  );
}

/** Round progress ring with the match percentage in the middle. */
export function FitRing({ value }: { value: number }) {
  return (
    <div className="fit" style={{ "--f": value } as CSSProperties}>
      <span>{value}%</span>
    </div>
  );
}

export function FitBadge({ value, label }: { value: number; label: string }) {
  return (
    <div className="fitw">
      <FitRing value={value} />
      <small>{label}</small>
    </div>
  );
}

export function Chips({
  items,
  highlight = [],
  style,
}: {
  items: string[];
  highlight?: string[];
  style?: CSSProperties;
}) {
  return (
    <div className="chips" style={style}>
      {items.map((item) => (
        <i key={item} className={highlight.includes(item) ? "hit" : undefined}>
          {item}
        </i>
      ))}
    </div>
  );
}

export function Progress({ value }: { value: number }) {
  return (
    <div
      className="prog"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <i style={{ width: `${value}%` }} />
    </div>
  );
}

export function StatCard({
  label,
  value,
  note,
  icon,
  highlight,
}: {
  label: string;
  value: ReactNode;
  note?: string;
  icon?: DashIconName;
  highlight?: boolean;
}) {
  return (
    <div className={cn("cd st", highlight && "key")}>
      <small>
        {icon ? <DashIcon name={icon} /> : null}
        {label}
      </small>
      <b>{value}</b>
      {note ? <em>{note}</em> : null}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon: DashIconName;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty">
      <div className="eico">
        <DashIcon name={icon} />
      </div>
      <h4>{title}</h4>
      <p>{text}</p>
      {action}
    </div>
  );
}

/** A tick list row. */
export function CheckRow({
  done,
  children,
  action,
}: {
  done: boolean;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className={cn("ck", done && "dn")}>
      <span>{done ? <DashIcon name="check" size={14} stroke="#fff" /> : null}</span>
      {children}
      {action}
    </div>
  );
}

/** Heading of a card with a link or button on the right. */
export function CardHead({ title, link }: { title: ReactNode; link?: ReactNode }) {
  return (
    <h3>
      {title}
      {link}
    </h3>
  );
}
