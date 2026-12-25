import { cn } from "@/lib/utils";

interface NexoraLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function NexoraLogo({
  className,
  showWordmark = true,
  size = "md",
}: NexoraLogoProps) {
  const iconSize = size === "sm" ? 24 : size === "lg" ? 36 : 28;
  const textClass =
    size === "sm"
      ? "text-sm tracking-[0.14em]"
      : size === "lg"
        ? "text-xl tracking-[0.16em]"
        : "text-[15px] tracking-[0.15em]";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="nexoraMarkGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9C7BFF" />
            <stop offset="100%" stopColor="#65D6FF" />
          </linearGradient>
        </defs>
        <rect
          x="1.25"
          y="1.25"
          width="33.5"
          height="33.5"
          rx="9"
          fill="#10121A"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.2"
        />
        <path
          d="M11 25V11L25 25V11"
          stroke="url(#nexoraMarkGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="11" cy="11" r="2.3" fill="#9C7BFF" />
        <circle cx="25" cy="11" r="2.3" fill="#65D6FF" />
        <circle cx="11" cy="25" r="2.3" fill="#F5F5FA" />
        <circle cx="25" cy="25" r="2.3" fill="#9C7BFF" />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-display font-semibold uppercase text-[#F5F5FA]",
            textClass
          )}
        >
          NEXORA <span className="text-[#9C7BFF] font-medium">AI</span>
        </span>
      )}
    </span>
  );
}
