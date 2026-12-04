"use client";

import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ThemeToggle from "@/components/theme-toggle";
import { MobileDashboardSidebar, type DashboardRole } from "./dashboard-sidebar";

type HeaderUser = {
  name?: string | null;
  email?: string | null;
  role?: string | null;
};

/** Reusable dashboard header with search, theme toggle, bell and user info. */
export function DashboardHeader({ role, user }: { role: DashboardRole; user: HeaderUser }) {
  const displayName = user.name ?? user.email ?? "User";
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[rgba(255,255,255,0.08)] bg-[#101C2C] px-4 text-[#F8F6F1] sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="lg:hidden">
          <MobileDashboardSidebar role={role} />
        </div>
        <div className="relative hidden w-full max-w-sm sm:block">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#AAB5C2]" />
          <Input
            placeholder="Search..."
            aria-label="Search"
            className="h-9 rounded-xl border-white/10 bg-white/5 pl-9 text-[#F8F6F1] placeholder:text-[#AAB5C2] focus-visible:border-[#D6B477] focus-visible:ring-[#D6B477]/30"
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <ThemeToggle />
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="relative text-[#AAB5C2] hover:bg-[#172A40] hover:text-[#F8F6F1]"
        >
          <Bell className="size-4" />
          <span className="absolute top-1 right-1 flex size-4 items-center justify-center rounded-full bg-[#D6B477] text-[10px] font-bold text-[#101C2C]">
            3
          </span>
        </Button>
        <div className="flex items-center gap-2 border-l border-[rgba(255,255,255,0.08)] pl-2 sm:pl-4">
          <span className="flex size-8 items-center justify-center rounded-full bg-[#D6B477] text-sm font-bold text-[#101C2C]">
            {initial}
          </span>
          <div className="hidden leading-tight sm:block">
            <p className="max-w-32 truncate text-sm font-semibold text-[#F8F6F1]">{displayName}</p>
            <p className="text-xs capitalize text-[#AAB5C2]">{user.role ?? role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
