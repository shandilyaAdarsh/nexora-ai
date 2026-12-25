import type { Metadata } from "next";
import { ShieldCheck, Database, Clock } from "lucide-react";
import { DemoBadge } from "@/components/ui/badge";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a NEXORA AI concept walkthrough or send an inquiry validated via Zod and stored securely when Supabase is configured.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="nexora-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9C7BFF]">
                CONTACT &amp; DEMO
              </span>
              <DemoBadge label="CONCEPT INQUIRY" />
            </div>
            <h1 className="display-section text-[#F5F5FA]">
              Let&apos;s explore{" "}
              <span className="text-gradient-aurora">what&apos;s possible.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#A0A4B4]">
              Submit the form to test full client-and-server Zod validation and
              Supabase persistence (when configured). No spam or fabricated sales
              promises.
            </p>

            <div className="space-y-4 pt-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Protected submissions",
                  text: "Server-side validation via /api/contact with strict insert-only RLS policies.",
                },
                {
                  icon: Database,
                  title: "Honest credential mode",
                  text: "Returns a simulated receipt automatically if Supabase env vars are not yet configured.",
                },
                {
                  icon: Clock,
                  title: "Concept Portfolio Notice",
                  text: "NEXORA AI is a fictional concept brand developed for G8G Agency's portfolio.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-[#10121A] p-4"
                  >
                    <Icon className="h-5 w-5 text-[#9C7BFF] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-sm font-semibold text-[#F5F5FA]">
                        {item.title}
                      </h2>
                      <p className="text-xs text-[#A0A4B4] mt-1 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
