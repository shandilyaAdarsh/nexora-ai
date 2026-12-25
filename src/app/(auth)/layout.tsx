import Link from "next/link";
import { NexoraLogo } from "@/components/ui/nexora-logo";
import { DemoBadge } from "@/components/ui/badge";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-dvh bg-[#08090D] flex flex-col lg:grid lg:grid-cols-12">
      {/* Left Ambient Brand Panel */}
      <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden border-r border-white/[0.08] bg-[#0B0D14] p-12 flex-col justify-between">
        <div
          className="pointer-events-none absolute inset-0 nexora-grid-bg opacity-45"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#9C7BFF]/18 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#65D6FF]/12 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Link href="/" className="w-fit inline-block">
            <NexoraLogo size="lg" />
          </Link>
        </div>

        <div className="relative z-10 space-y-5 max-w-md">
          <DemoBadge label="WORKSPACE ACCESS" />
          <h2 className="display-sub text-[#F5F5FA] text-3xl leading-tight">
            One calm workspace for workflows, agents, and operational clarity.
          </h2>
          <p className="text-sm leading-relaxed text-[#A0A4B4]">
            Authenticated routes are protected server-side via Next.js proxy and
            Supabase SSR sessions. All tenant records are scoped with PostgreSQL
            Row Level Security.
          </p>
        </div>

        <p className="relative z-10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7085]">
          NEXORA AI · Think Beyond Automation.
        </p>
      </div>

      {/* Right Auth Form Column */}
      <div className="flex-1 lg:col-span-7 flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-16">
        <div className="lg:hidden mb-8">
          <Link href="/">
            <NexoraLogo size="md" />
          </Link>
        </div>
        <div className="w-full max-w-md mx-auto">{children}</div>
      </div>
    </div>
  );
}
