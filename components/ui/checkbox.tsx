import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  ref?: Ref<HTMLInputElement>;
}

// Native checkbox, accent-coloured in brand green
export const Checkbox = ({ label, className, ref, ...props }: CheckboxProps) => {
  return (
    <label
      className={cn(
        "text-ink inline-flex cursor-pointer items-center gap-2.5 text-[15px]",
        className,
      )}
    >
      <input
        ref={ref}
        type="checkbox"
        className="accent-green size-[18px] cursor-pointer"
        {...props}
      />
      {label}
    </label>
  );
};
