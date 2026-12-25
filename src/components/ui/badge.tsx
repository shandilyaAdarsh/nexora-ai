import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant =
  | "default"
  | "violet"
  | "cyan"
  | "success"
  | "warning"
  | "error"
  | "demo";

const badgeStyles: Record<BadgeVariant, string> = {
  default: "bg-white/[0.06] text-[#A0A4B4] border-white/[0.09]",
  violet: "bg-[#9C7BFF]/15 text-[#C7B4FF] border-[#9C7BFF]/30",
  cyan: "bg-[#65D6FF]/12 text-[#8DE0FF] border-[#65D6FF]/28",
  success: "bg-[#42D99B]/12 text-[#6EE8B5] border-[#42D99B]/30",
  warning: "bg-[#F4C76A]/12 text-[#F8D891] border-[#F4C76A]/30",
  error: "bg-[#FF7272]/12 text-[#FFA0A0] border-[#FF7272]/30",
  demo: "bg-[#1A1D29] text-[#65D6FF] border-[#65D6FF]/30 tracking-[0.1em]",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  className,
  variant = "default",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em]",
        badgeStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function DemoBadge({ label = "DEMO DATA" }: { label?: string }) {
  return (
    <Badge variant="demo">
      <span className="h-1.5 w-1.5 rounded-full bg-[#65D6FF] animate-nexora-pulse" />
      {label}
    </Badge>
  );
}
