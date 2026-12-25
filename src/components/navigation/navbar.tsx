"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Workflow,
  Bot,
  Layers,
  Activity,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { NexoraLogo } from "@/components/ui/nexora-logo";
import { LinkButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PLATFORM_MENU = [
  {
    href: "/platform#automation",
    label: "Workflow Automation",
    desc: "Visual node pipelines with local dry-run simulation",
    icon: Workflow,
  },
  {
    href: "/platform#orchestration",
    label: "AI Orchestration",
    desc: "Coordinate specialized agents with explicit gates",
    icon: Bot,
  },
  {
    href: "/platform#connectivity",
    label: "Data Connectivity",
    desc: "Structured system blueprints & schema mapping",
    icon: Layers,
  },
  {
    href: "/platform#analytics",
    label: "Monitoring & Insights",
    desc: "Step-level simulation telemetry & review logs",
    icon: Activity,
  },
  {
    href: "/platform#security",
    label: "Security & RLS",
    desc: "Workspace-scoped PostgreSQL isolation",
    icon: ShieldCheck,
  },
];

const NAV_LINKS = [
  { href: "/agents", label: "AI Agents" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [prevPathname, setPrevPathname] = React.useState(pathname);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setDropdownOpen(false);
  }

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="nexora-container">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 md:px-5 h-16 transition-all duration-300",
            scrolled
              ? "nexora-glass shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
              : "bg-transparent border border-transparent"
          )}
        >
          <Link href="/" className="shrink-0 focus-visible:rounded-lg">
            <NexoraLogo size="md" />
          </Link>

          {/* Desktop Center Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
                  pathname.startsWith("/platform") || dropdownOpen
                    ? "text-[#F5F5FA] bg-white/[0.06]"
                    : "text-[#A0A4B4] hover:text-[#F5F5FA] hover:bg-white/[0.04]"
                )}
              >
                Platform
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    dropdownOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    role="menu"
                    className="absolute left-0 top-full mt-3 w-[340px] rounded-2xl border border-white/10 bg-[#10121A]/95 p-2 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
                  >
                    <div className="px-3 py-2 flex items-center justify-between border-b border-white/[0.07] mb-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9C7BFF]">
                        Intelligence Layer
                      </span>
                      <Link
                        href="/platform"
                        className="inline-flex items-center gap-1 text-[11px] text-[#A0A4B4] hover:text-[#F5F5FA]"
                      >
                        Overview <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                    {PLATFORM_MENU.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/[0.05]"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1A1D29] text-[#9C7BFF]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-medium text-[#F5F5FA]">
                              {item.label}
                            </span>
                            <span className="block text-xs text-[#A0A4B4] leading-snug mt-0.5">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-[#F5F5FA] bg-white/[0.06]"
                      : "text-[#A0A4B4] hover:text-[#F5F5FA] hover:bg-white/[0.04]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <LinkButton href="/login" variant="ghost" size="sm">
              Log in
            </LinkButton>
            <LinkButton href="/signup" variant="primary" size="sm">
              <Sparkles className="h-3.5 w-3.5" />
              Get Started
            </LinkButton>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141722]/90 text-[#F5F5FA]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden nexora-container mt-2"
          >
            <div className="rounded-2xl border border-white/10 bg-[#0E1017]/95 backdrop-blur-2xl p-4 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              <div className="flex flex-col gap-1">
                <Link
                  href="/platform"
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#F5F5FA] hover:bg-white/[0.06]"
                >
                  Platform
                </Link>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      pathname.startsWith(link.href)
                        ? "bg-white/[0.07] text-[#F5F5FA]"
                        : "text-[#A0A4B4] hover:bg-white/[0.05] hover:text-[#F5F5FA]"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#A0A4B4] hover:bg-white/[0.05] hover:text-[#F5F5FA]"
                >
                  Contact
                </Link>
              </div>
              <div className="mt-4 pt-4 border-t border-white/[0.08] grid grid-cols-2 gap-2.5">
                <LinkButton href="/login" variant="secondary" size="md" className="w-full">
                  Log in
                </LinkButton>
                <LinkButton href="/signup" variant="primary" size="md" className="w-full">
                  Get Started
                </LinkButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
