"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import type { DashboardRole } from "@/components/dashboard/dashboard-sidebar";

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

  return <DashboardOverview role={role} name={name} />;
};

export default Dashboard;
