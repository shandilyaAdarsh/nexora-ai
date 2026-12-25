import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NexoraLogo } from "@/components/ui/nexora-logo";
import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-dvh bg-[#08090D] flex flex-col items-center justify-center px-5 text-center gap-6">
      <NexoraLogo size="md" />
      <div className="space-y-2 max-w-md">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#9C7BFF]">
          Error 404
        </span>
        <h1 className="display-section text-[#F5F5FA]">Page not found.</h1>
        <p className="text-sm text-[#A0A4B4]">
          The route you requested does not exist in this NEXORA AI workspace.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <LinkButton href="/" variant="primary">
          <ArrowLeft className="h-4 w-4" />
          Back Home
        </LinkButton>
        <Link href="/platform" className="text-sm text-[#A0A4B4] hover:text-[#F5F5FA]">
          Explore Platform
        </Link>
      </div>
    </div>
  );
}
