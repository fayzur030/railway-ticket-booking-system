"use client";

import { useSession } from "@/lib/auth-client";
import { DashboardSidebar, type DashboardRole } from "@/components/dashboard/dashboard-sidebar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";

/** Shared dashboard shell — sidebar + header on every dashboard page. */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const role = (session?.user?.role ?? "passenger") as DashboardRole;

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {!isPending && session && <DashboardSidebar role={role} />}
      <div className="min-w-0 flex-1">
        {!isPending && session && <DashboardHeader role={role} user={session.user} />}
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
