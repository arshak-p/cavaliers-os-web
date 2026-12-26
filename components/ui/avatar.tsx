import Image from "next/image";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/format";

interface AvatarProps {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}

// Round avatar: photo when available, otherwise the person's initials on green
export const Avatar = ({ name, src, size = 40, className }: AvatarProps) => {
  return (
    <span
      className={cn(
        "bg-green text-cream relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      title={name}
    >
      {src ? (
        <Image src={src} alt={name} fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <span aria-label={name}>{initials(name)}</span>
      )}
    </span>
  );
};

// Overlapping row of avatars with an optional "+N" overflow
export const AvatarStack = ({
  people,
  size = 36,
  max = 4,
}: {
  people: { name: string; src?: string }[];
  size?: number;
  max?: number;
}) => {
  const shown = people.slice(0, max);
  const extra = people.length - shown.length;
  return (
    <div className="flex items-center" role="group" aria-label={`${people.length} people`}>
      {shown.map((p, i) => (
        <Avatar
          key={p.name}
          {...p}
          size={size}
          className={cn("border-2 border-white", i > 0 && "-ml-2.5")}
        />
      ))}
      {extra > 0 && (
        <span
          className="bg-cream text-green -ml-2.5 inline-flex items-center justify-center rounded-full border-2 border-white text-xs font-semibold"
          style={{ width: size, height: size }}
        >
          +{extra}
        </span>
      )}
    </div>
  );
};
