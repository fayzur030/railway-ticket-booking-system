"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { DashboardSidebar, type DashboardRole } from "@/components/dashboard/dashboard-sidebar";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";

/** Role-based dashboard — role comes from the existing auth session. */
const Dashboard = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  useEffect(() => {
    if (!isPending && !user) router.push("/login");
  }, [isPending, user, router]);

  if (isPending || !user) {
    return <div className="p-8 text-sm text-muted-foreground">Loading dashboard...</div>;
  }

  const role = (user.role ?? "passenger") as DashboardRole;
  const name = user.name ?? user.email ?? "Passenger";

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar role={role} />
      <div className="min-w-0 flex-1">
        <DashboardHeader role={role} user={user} />
        <main className="p-4 sm:p-6 lg:p-8">
          <DashboardOverview role={role} name={name} />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
