import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-11 w-full rounded-xl border border-white/10 bg-[#0D0F16] px-3.5 text-sm text-[#F5F5FA] placeholder:text-[#6B7085] transition-colors focus:border-[#9C7BFF] focus:outline-none focus:ring-1 focus:ring-[#9C7BFF]/40 disabled:opacity-50",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full rounded-xl border border-white/10 bg-[#0D0F16] px-3.5 py-3 text-sm text-[#F5F5FA] placeholder:text-[#6B7085] transition-colors focus:border-[#9C7BFF] focus:outline-none focus:ring-1 focus:ring-[#9C7BFF]/40 disabled:opacity-50",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "h-11 w-full rounded-xl border border-white/10 bg-[#0D0F16] px-3.5 text-sm text-[#F5F5FA] transition-colors focus:border-[#9C7BFF] focus:outline-none focus:ring-1 focus:ring-[#9C7BFF]/40 disabled:opacity-50",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "block text-xs font-medium uppercase tracking-[0.08em] text-[#A0A4B4]",
        className
      )}
      {...props}
    />
  );
}
