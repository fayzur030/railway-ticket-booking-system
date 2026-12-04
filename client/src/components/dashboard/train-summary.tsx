import { Activity, CirclePause, CircleCheck, TrainFront } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { TrainRow } from "@/lib/train";

/** Summary numbers calculated from the fetched train data. */
export function TrainSummary({ trains }: { trains: TrainRow[] }) {
  const cards = [
    { label: "Total Trains", value: trains.length, icon: TrainFront },
    {
      label: "Active Trains",
      value: trains.filter((train) => (train.status ?? "active") === "active").length,
      icon: CircleCheck,
    },
    {
      label: "Inactive Trains",
      value: trains.filter((train) => train.status === "inactive").length,
      icon: CirclePause,
    },
    {
      label: "Intercity Trains",
      value: trains.filter((train) => (train.trainType ?? "intercity") === "intercity").length,
      icon: Activity,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.label} className="rounded-2xl border-border shadow-sm transition-shadow hover:shadow-md">
            <div className="flex items-start justify-between gap-3 p-5">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                <p className="mt-2 text-2xl font-bold text-foreground">{card.value}</p>
              </div>
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#D6B477]/15 text-[#A9813F] dark:text-[#D6B477]">
                <Icon className="size-4" />
              </span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
