import type { Ref, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { controlClass } from "./controlStyles";
import { ChevronDown } from "./Icon";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  placeholder?: string;
  ref?: Ref<HTMLSelectElement>;
}

/**
 * Native select with the site styling. Native keeps keyboard, mobile pickers and screen readers correct.
 * The reference replaces it with a custom menu; that needs Radix Select, which is pending approval.
 */
export function Select({ options, placeholder, className, ref, ...props }: SelectProps) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(controlClass, "h-[52px] cursor-pointer appearance-none pr-11", className)}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="text-green pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
      />
    </div>
  );
}
