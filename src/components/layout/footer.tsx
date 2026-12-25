"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Github, Globe, Linkedin, Twitter } from "lucide-react";
import { NexoraLogo } from "@/components/ui/nexora-logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Platform Overview", href: "/platform" },
      { label: "AI Agent Library", href: "/agents" },
      { label: "Workflow Builder", href: "/app/workflows" },
      { label: "Pricing Concepts", href: "/pricing" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "SaaS Operations", href: "/solutions/saas" },
      { label: "E-commerce", href: "/solutions/e-commerce" },
      { label: "Financial Operations", href: "/solutions/financial-operations" },
      { label: "Customer Support", href: "/solutions/customer-support" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "All Resources", href: "/resources" },
      { label: "Automation Guides", href: "/resources/designing-human-in-the-loop-ai-workflows" },
      { label: "RLS Security Notes", href: "/resources/workspace-security-with-row-level-security" },
      { label: "Contact & Demo", href: "/contact" },
    ],
  },
  {
    title: "Legal & Concept",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/signup" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = React.useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please enter a valid email address.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Unable to submit right now.");
    }
  }

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#06070B]">
      <div className="nexora-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="w-fit">
              <NexoraLogo size="md" />
            </Link>
            <p className="text-sm leading-relaxed text-[#A0A4B4] max-w-sm">
              Think Beyond Automation. NEXORA AI is a fictional concept SaaS
              platform created for G8G Agency&apos;s portfolio. All metrics,
              workflows, and integrations shown in demo mode are simulated.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5 max-w-sm">
              <label
                htmlFor="footer-newsletter"
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A4B4]"
              >
                Concept Release Notes (Simulated)
              </label>
              <div className="flex gap-2">
                <Input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email address for simulated newsletter"
                />
                <Button
                  type="submit"
                  variant="secondary"
                  size="md"
                  disabled={status === "loading"}
                  className="shrink-0 px-4"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              {status === "success" && (
                <p className="inline-flex items-center gap-1.5 text-xs text-[#42D99B]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {feedback}
                </p>
              )}
              {status === "error" && (
                <p className="text-xs text-[#FF7272]">{feedback}</p>
              )}
            </form>

            <div className="flex items-center gap-2 pt-1">
              {[
                { label: "X / Twitter", icon: Twitter, href: "https://x.com" },
                { label: "GitHub", icon: Github, href: "https://github.com" },
                { label: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
                { label: "Website", icon: Globe, href: "/platform" },
              ].map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#10121A] text-[#A0A4B4] transition-colors hover:border-[#9C7BFF]/45 hover:text-[#F5F5FA]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Multi-column Links */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3.5">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F5FA]">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-[#A0A4B4] transition-colors hover:text-[#F5F5FA]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7085]">
          <p>
            &copy; {new Date().getFullYear()} NEXORA AI — Concept brand developed
            for G8G Agency portfolio demonstration.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-[#F5F5FA] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#F5F5FA] transition-colors">
              Terms
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#65D6FF]">
              Simulated Data Notice
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
