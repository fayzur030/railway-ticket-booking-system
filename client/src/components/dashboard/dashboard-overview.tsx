import { ArrowRight, ChevronDown, TrendingUp } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import type { DashboardRole } from "./dashboard-sidebar";

type Stat = { label: string; value: string; note: string };

const statsByRole: Record<DashboardRole, Stat[]> = {
  passenger: [
    { label: "Total Bookings", value: "12", note: "+2 this month" },
    { label: "Upcoming Trips", value: "3", note: "Next: Dhaka → Sylhet" },
    { label: "Cancelled Tickets", value: "1", note: "Refund completed" },
    { label: "Total Spent", value: "৳ 8,450", note: "All time" },
  ],
  operator: [
    { label: "Total Trains", value: "4", note: "2 active today" },
    { label: "Active Schedules", value: "18", note: "On time: 16" },
    { label: "Total Bookings", value: "326", note: "+24 this week" },
    { label: "Revenue", value: "৳ 124,800", note: "This month" },
  ],
  admin: [
    { label: "Total Users", value: "1,284", note: "+38 this month" },
    { label: "Total Trains", value: "32", note: "All active" },
    { label: "Total Bookings", value: "4,910", note: "+312 this month" },
    { label: "Total Revenue", value: "৳ 1,842,600", note: "This year" },
  ],
};

const activityByRole: Record<DashboardRole, { title: string; detail: string; time: string }[]> = {
  passenger: [
    { title: "Booking confirmed", detail: "Dhaka → Chattagram · PNR BK-8F3K2", time: "2 hours ago" },
    { title: "Payment successful", detail: "৳ 1,250 paid via Stripe", time: "Yesterday" },
    { title: "Seat selected", detail: "Coach B · Seat 24", time: "2 days ago" },
  ],
  operator: [
    { title: "Schedule delayed", detail: "Sonar Bangla Express · 15 min", time: "1 hour ago" },
    { title: "New booking", detail: "Mohanagar Express · 4 seats", time: "3 hours ago" },
    { title: "Seat map updated", detail: "Coach A · Padma Express", time: "Yesterday" },
  ],
  admin: [
    { title: "New user registered", detail: "demo.passenger@example.com", time: "35 min ago" },
    { title: "Payment received", detail: "৳ 2,400 · Booking #1042", time: "2 hours ago" },
    { title: "Refund processed", detail: "৳ 890 · PNR BK-2L9M1", time: "Yesterday" },
  ],
};

const chartByRole: Record<DashboardRole, { label: string; value: number }[]> = {
  passenger: [
    { label: "Jan", value: 45 },
    { label: "Feb", value: 62 },
    { label: "Mar", value: 38 },
    { label: "Apr", value: 80 },
  ],
  operator: [
    { label: "Mon", value: 55 },
    { label: "Tue", value: 72 },
    { label: "Wed", value: 64 },
    { label: "Thu", value: 90 },
  ],
  admin: [
    { label: "Q1", value: 50 },
    { label: "Q2", value: 68 },
    { label: "Q3", value: 77 },
    { label: "Q4", value: 95 },
  ],
};

const welcomeByRole: Record<DashboardRole, string> = {
  passenger: "Manage your journeys, tickets and bookings in one place.",
  operator: "Monitor your assigned trains, schedules and bookings.",
  admin: "Manage the railway system and track overall performance.",
};

/** Reusable statistic card. */
function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
      <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
      <p className="mt-1 text-xs text-[#A9813F] dark:text-[#D6B477]">{stat.note}</p>
    </div>
  );
}

/** Role-based dashboard overview with dummy data only. */
export function DashboardOverview({ role, name }: { role: DashboardRole; name: string }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#A9813F] dark:text-[#D6B477] uppercase">
            {role} dashboard
          </p>
          <h1 className="mt-1 text-2xl font-bold text-foreground sm:text-3xl">
            Welcome back, {name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{welcomeByRole[role]}</p>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline" size="sm" className="rounded-full">
                  Last 30 days <ChevronDown className="size-3.5" />
                </Button>
              }
            />
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem>Today</DropdownMenuItem>
                <DropdownMenuItem>Last 7 days</DropdownMenuItem>
                <DropdownMenuItem>Last 30 days</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#D6B477]/40 px-3 py-1 text-xs font-medium text-[#A9813F] dark:text-[#D6B477]">
            <TrendingUp className="size-3.5" /> All systems operational
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsByRole[role].map((stat) => (
          <StatCard key={stat.label} stat={stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">Recent activity</h2>
            <span className="text-xs text-muted-foreground">View all <ArrowRight className="inline size-3" /></span>
          </div>
          <div className="divide-y divide-border">
            {activityByRole[role].map((item) => (
              <div key={item.title} className="flex items-center justify-between gap-4 rounded-lg py-3 transition-colors hover:bg-muted/40">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{item.detail}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <h2 className="mb-4 text-base font-semibold text-foreground">Performance</h2>
          <div className="space-y-4">
            {chartByRole[role].map((bar) => (
              <div key={bar.label}>
                <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                  <span>{bar.label}</span>
                  <span>{bar.value}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-[#D6B477]" style={{ width: `${bar.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
        <h2 className="mb-4 text-base font-semibold text-foreground">
          {role === "passenger" ? "Recent bookings" : role === "operator" ? "Assigned trains" : "Recent bookings"}
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="pb-2 font-medium">{role === "operator" ? "Train" : "PNR"}</th>
                <th className="pb-2 font-medium">Journey</th>
                <th className="pb-2 font-medium">Date</th>
                <th className="pb-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {(role === "operator"
                ? [
                    ["Sonar Bangla Express", "Dhaka → Chattagram", "12 Dec 2026", "On Time"],
                    ["Mohanagar Express", "Dhaka → Sylhet", "13 Dec 2026", "Delayed"],
                  ]
                : [
                    ["BK-8F3K2", "Dhaka → Chattagram", "12 Dec 2026", "Confirmed"],
                    ["BK-2L9M1", "Dhaka → Rajshahi", "09 Dec 2026", "Cancelled"],
                  ]
              ).map((row) => (
                <tr key={row[0]} className="transition-colors hover:bg-muted/40">
                  <td className="py-3 font-medium text-foreground">{row[0]}</td>
                  <td className="py-3 text-muted-foreground">{row[1]}</td>
                  <td className="py-3 text-muted-foreground">{row[2]}</td>
                  <td className="py-3 text-[#A9813F] dark:text-[#D6B477]">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
