import type { Ref, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { controlClass } from "./controlStyles";

export function Textarea({
  className,
  ref,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { ref?: Ref<HTMLTextAreaElement> }) {
  return (
    <textarea
      ref={ref}
      className={cn(controlClass, "min-h-[120px] resize-y py-3.5", className)}
      {...props}
    />
  );
}
