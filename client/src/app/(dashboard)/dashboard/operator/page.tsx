"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** Operator Overview — URL: /dashboard/operator */
const OperatorDashboard = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  useEffect(() => {
    if (!isPending && !user) router.push("/login");
  }, [isPending, user, router]);

  if (isPending || !user) {
    return <div className="p-8 text-sm text-muted-foreground">Loading dashboard...</div>;
  }

  if (user.role !== "operator") {
    return (
      <Card className="max-w-lg rounded-2xl">
        <CardHeader>
          <CardTitle>Access denied</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          This page belongs to the operator dashboard.
        </CardContent>
      </Card>
    );
  }

  return <DashboardOverview role="operator" name={user.name ?? user.email ?? "Operator"} />;
};

export default OperatorDashboard;
