import Link from "next/link";
import { User, ShieldCheck, CreditCard, ArrowUpRight } from "lucide-react";

const SETTINGS_SECTIONS = [
  {
    href: "/app/settings/profile",
    title: "Profile & Workspace",
    description: "Update display name, job title, and workspace preferences.",
    icon: User,
  },
  {
    href: "/app/settings/security",
    title: "Security",
    description: "Inspect session mode and update your account password when Supabase Auth is active.",
    icon: ShieldCheck,
  },
  {
    href: "/app/settings/billing",
    title: "Billing (Concept Placeholder)",
    description: "View the illustrative concept plan associated with your workspace.",
    icon: CreditCard,
  },
];

export default function SettingsHubPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7BFF]">
          Settings
        </span>
        <h1 className="font-display text-3xl font-semibold text-[#F5F5FA] mt-2">
          Workspace Settings
        </h1>
        <p className="text-sm text-[#A0A4B4] mt-1">
          Manage your profile, security posture, and concept subscription tier.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {SETTINGS_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <Link
              key={sec.href}
              href={sec.href}
              className="nexora-hairline rounded-2xl p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#9C7BFF]/30 bg-[#9C7BFF]/12 text-[#9C7BFF]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="font-display text-lg font-semibold text-[#F5F5FA]">
                  {sec.title}
                </h2>
                <p className="text-xs leading-relaxed text-[#A0A4B4]">
                  {sec.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-[#9C7BFF]">
                Open <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
