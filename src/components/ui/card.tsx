import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/[0.09] bg-[#141722]/85 backdrop-blur-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  badge,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  badge?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center mx-auto max-w-3xl" : "max-w-3xl",
        className
      )}
    >
      {(eyebrow || badge) && (
        <div className="flex flex-wrap items-center gap-3">
          {eyebrow && (
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9C7BFF]">
              {eyebrow}
            </span>
          )}
          {badge}
        </div>
      )}
      <h2 className="display-section text-[#F5F5FA]">{title}</h2>
      {description && (
        <p className="text-base md:text-lg leading-relaxed text-[#A0A4B4] max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
