import type { InputHTMLAttributes, Ref } from "react";
import { cn } from "@/lib/cn";
import { controlClass } from "./controlStyles";

export function Input({
  className,
  ref,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }) {
  return <input ref={ref} className={cn(controlClass, "h-[52px]", className)} {...props} />;
}
