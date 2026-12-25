"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Workflow,
  Bot,
  Plug,
  BarChart3,
  Settings,
  Search,
  Bell,
  HelpCircle,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
} from "lucide-react";
import { NexoraLogo } from "@/components/ui/nexora-logo";
import { DemoBadge } from "@/components/ui/badge";
import { useWorkspace } from "@/components/dashboard/workspace-store";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/app", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/app/workflows", label: "Workflows", icon: Workflow },
  { href: "/app/agents", label: "AI Agents", icon: Bot },
  { href: "/app/integrations", label: "Integrations", icon: Plug },
  { href: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, activity } = useWorkspace();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [prevPathname, setPrevPathname] = React.useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setNotifOpen(false);
  }

  async function handleLogout() {
    if (session.mode === "supabase") {
      const supabase = createSupabaseBrowserClient();
      if (supabase) await supabase.auth.signOut();
    } else {
      await fetch("/api/demo-session", { method: "DELETE" });
    }
    router.push("/login");
    router.refresh();
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    router.push(`/app/workflows?q=${encodeURIComponent(searchQuery.trim())}`);
  }

  const initials = session.fullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-dvh bg-[#08090D] flex">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col shrink-0 border-r border-white/[0.08] bg-[#0B0D14] transition-all duration-250 sticky top-0 h-dvh",
          collapsed ? "w-[76px]" : "w-[252px]"
        )}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-white/[0.07]">
          <Link href="/" className="overflow-hidden">
            <NexoraLogo size="sm" showWordmark={!collapsed} />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7085] hover:bg-white/[0.05] hover:text-[#F5F5FA] cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Workspace navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#9C7BFF]/15 text-[#F5F5FA] border border-[#9C7BFF]/30"
                    : "text-[#A0A4B4] border border-transparent hover:bg-white/[0.04] hover:text-[#F5F5FA]",
                  collapsed && "justify-center px-0"
                )}
              >
                <Icon className={cn("h-4 w-4 shrink-0", active && "text-[#9C7BFF]")} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/[0.07] space-y-2">
          {!collapsed && (
            <div className="rounded-xl border border-white/[0.07] bg-[#10121A] p-3">
              <p className="text-xs font-medium text-[#F5F5FA] truncate">
                {session.workspaceName}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#65D6FF] mt-0.5">
                {session.mode === "demo-sandbox" ? "LOCAL DEMO SANDBOX" : `ROLE · ${session.role}`}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#A0A4B4] hover:bg-[#FF7272]/10 hover:text-[#FF9B9B] transition-colors cursor-pointer",
              collapsed && "justify-center px-0"
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-[264px] bg-[#0B0D14] border-r border-white/10 p-4 flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <NexoraLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#A0A4B4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                      active
                        ? "bg-[#9C7BFF]/15 text-[#F5F5FA]"
                        : "text-[#A0A4B4] hover:bg-white/[0.05]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#FF9B9B] hover:bg-[#FF7272]/10"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </aside>
        </div>
      )}

      {/* Main Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-white/[0.08] bg-[#08090D]/85 backdrop-blur-xl px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#141722] text-[#F5F5FA]"
            >
              <Menu className="h-4 w-4" />
            </button>

            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden sm:block w-full max-w-sm"
            >
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7085]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search workflows..."
                aria-label="Search workflows"
                className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#10121A] pl-9 pr-3 text-xs text-[#F5F5FA] placeholder:text-[#6B7085] focus:border-[#9C7BFF] focus:outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {session.mode === "demo-sandbox" && (
              <span className="hidden md:inline-flex">
                <DemoBadge label="SIMULATED WORKSPACE" />
              </span>
            )}

            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#10121A] text-[#A0A4B4] hover:text-[#F5F5FA] cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#65D6FF]" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-white/10 bg-[#10121A] p-3 shadow-2xl">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.07]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A0A4B4]">
                      Recent Events (Demo)
                    </span>
                  </div>
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {activity.slice(0, 4).map((item) => (
                      <div key={item.id} className="rounded-lg bg-[#141722] p-2.5 text-xs">
                        <p className="text-[#D6D9E5] leading-snug">{item.message}</p>
                        <p className="font-mono text-[10px] text-[#6B7085] mt-1">
                          {item.event_type}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/resources"
              aria-label="Help and resources"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#10121A] text-[#A0A4B4] hover:text-[#F5F5FA]"
            >
              <HelpCircle className="h-4 w-4" />
            </Link>

            <Link
              href="/app/settings/profile"
              className="flex items-center gap-2.5 rounded-lg border border-white/[0.08] bg-[#10121A] pl-1.5 pr-3 py-1 hover:border-[#9C7BFF]/40 transition-colors"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#9C7BFF] to-[#65D6FF] font-mono text-[10px] font-bold text-[#08090D]">
                {initials || "NX"}
              </span>
              <span className="hidden sm:block text-xs font-medium text-[#F5F5FA] max-w-[110px] truncate">
                {session.fullName}
              </span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
