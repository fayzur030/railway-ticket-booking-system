"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertCircle,
  Copy,
  EllipsisVertical,
  Eye,
  LoaderCircle,
  Plus,
  RefreshCw,
  TrainFront,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { emptyTrainFilters, type TrainFilterState, type TrainRow } from "@/lib/train";
import { AddTrainForm } from "@/components/dashboard/add-train-form";
import { TrainFilters } from "@/components/dashboard/train-filters";
import { TrainSummary } from "@/components/dashboard/train-summary";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type ManageRole = "admin" | "operator";

/** Row actions — safe UI helpers; no delete API exists yet. */
function TrainActions({ train, onRefresh }: { train: TrainRow; onRefresh: () => void }) {
  const number = train.trainNumber ?? train.number ?? "—";
  const name = train.trainName ?? train.name ?? "Train";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" aria-label={`Actions for ${name}`}>
            <EllipsisVertical className="size-4" />
          </Button>
        }
      />
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => toast.info(`${name} · ${number}`)}>
            <Eye className="size-4" /> View details
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(number);
                toast.success("Train number copied.");
              } catch {
                toast.error("Could not copy the train number.");
              }
            }}
          >
            <Copy className="size-4" /> Copy number
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onRefresh}>
            <RefreshCw className="size-4" /> Refresh list
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * Shared Train Management screen used by both Admin and Operator dashboards.
 * The role prop decides which dashboard owns the page.
 */
export function TrainManagement({ expectedRole }: { expectedRole: ManageRole }) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const role = session?.user?.role;
  const allowed = role === expectedRole;

  const [trains, setTrains] = useState<TrainRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filters, setFilters] = useState<TrainFilterState>(emptyTrainFilters);

  const loadTrains = useCallback(async () => {
    setError("");
    try {
      const response = await fetch("/api/trains");
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        setError(result?.error?.message ?? "Could not load trains.");
        return;
      }
      setTrains(result.data ?? []);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isPending && !session) router.push("/login");
  }, [isPending, session, router]);

  useEffect(() => {
    if (!allowed) return;
    const timer = window.setTimeout(() => void loadTrains(), 0);
    return () => window.clearTimeout(timer);
  }, [allowed, loadTrains]);

  const stations = useMemo(() => {
    const values = trains.flatMap((train) => [
      train.fromStation,
      train.toStation ?? train.destination,
    ]);
    return Array.from(new Set(values.filter(Boolean) as string[])).sort();
  }, [trains]);

  const filteredTrains = useMemo(() => {
    return trains.filter((train) => {
      const name = (train.trainName ?? train.name ?? "").toLowerCase();
      const number = (train.trainNumber ?? train.number ?? "").toLowerCase();
      const from = (train.fromStation ?? "").toLowerCase();
      const to = (train.toStation ?? train.destination ?? "").toLowerCase();
      const type = train.trainType ?? "intercity";
      const status = train.status ?? "active";

      return (
        name.includes(filters.searchName.toLowerCase().trim()) &&
        number.includes(filters.searchNumber.toLowerCase().trim()) &&
        from.includes(filters.searchFrom.toLowerCase().trim()) &&
        to.includes(filters.searchTo.toLowerCase().trim()) &&
        (filters.trainType === "all" || type === filters.trainType) &&
        (filters.status === "all" || status === filters.status) &&
        (filters.fromStation === "all" || train.fromStation === filters.fromStation) &&
        (filters.toStation === "all" ||
          (train.toStation ?? train.destination) === filters.toStation)
      );
    });
  }, [trains, filters]);

  const changeFilter = (key: keyof TrainFilterState, value: string | null) => {
    setFilters((current) => ({ ...current, [key]: value ?? "" }));
  };

  if (isPending || !session) {
    return <div className="p-8 text-sm text-muted-foreground">Loading...</div>;
  }

  if (!allowed) {
    return (
      <div className="p-8">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Access denied</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            This page belongs to the {expectedRole} dashboard.
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#A9813F] uppercase">{role} workspace</p>
          <h1 className="mt-1 text-2xl font-bold text-foreground sm:text-3xl">Manage Trains</h1>
          <p className="mt-1 text-sm text-muted-foreground">Search, filter and add trains in one place.</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger
            render={
              <Button className="rounded-full bg-[#D6B477] font-semibold text-[#101C2C] hover:bg-[#E6C68F]">
                <Plus className="size-4" /> Add Train
              </Button>
            }
          />
          <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-2xl">
            <DialogTitle className="sr-only">Add a new train</DialogTitle>
            <AddTrainForm
              onCreated={() => {
                setDialogOpen(false);
                void loadTrains();
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <TrainSummary trains={trains} />

      <TrainFilters
        filters={filters}
        stations={stations}
        onChange={changeFilter}
        onClear={() => setFilters(emptyTrainFilters)}
      />

      <Card className="rounded-2xl border-border shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">
            Train List <span className="ml-1 text-sm font-normal text-muted-foreground">({filteredTrains.length})</span>
          </CardTitle>
          <Button variant="ghost" size="icon" aria-label="Refresh trains" onClick={() => void loadTrains()}>
            <RefreshCw className="size-4" />
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-14 text-sm text-muted-foreground">
              <LoaderCircle className="size-4 animate-spin" /> Loading trains...
            </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-3 py-14 text-center">
              <AlertCircle className="size-8 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
              <Button variant="outline" size="sm" onClick={() => void loadTrains()}>
                <RefreshCw className="size-4" /> Try again
              </Button>
            </div>
          ) : trains.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-14 text-center text-sm text-muted-foreground">
              <TrainFront className="size-8 text-[#D6B477]" />
              No trains yet. Add your first train using the button above.
            </div>
          ) : filteredTrains.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-14 text-center text-sm text-muted-foreground">
              <TrainFront className="size-8 text-[#D6B477]" />
              No trains match your search or filters.
              <Button variant="outline" size="sm" onClick={() => setFilters(emptyTrainFilters)}>
                Clear filters
              </Button>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <Table className="min-w-[1100px]">
                  <TableHeader>
                    <TableRow className="text-xs text-muted-foreground">
                      <TableHead>Train Name</TableHead>
                      <TableHead>Train Number</TableHead>
                      <TableHead>Train Type</TableHead>
                      <TableHead>Starting Station</TableHead>
                      <TableHead>Destination Station</TableHead>
                      <TableHead>Departure</TableHead>
                      <TableHead>Arrival</TableHead>
                      <TableHead>Total Seats</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTrains.map((train) => (
                      <TableRow key={String(train._id)} className="hover:bg-muted/40">
                        <TableCell className="font-medium">{train.trainName ?? train.name ?? "—"}</TableCell>
                        <TableCell>{train.trainNumber ?? train.number ?? "—"}</TableCell>
                        <TableCell className="capitalize">{train.trainType ?? "—"}</TableCell>
                        <TableCell>{train.fromStation ?? "—"}</TableCell>
                        <TableCell>{train.toStation ?? train.destination ?? "—"}</TableCell>
                        <TableCell>{train.departureTime ?? "—"}</TableCell>
                        <TableCell>{train.arrivalTime ?? "—"}</TableCell>
                        <TableCell>{train.totalSeats ?? train.capacity ?? "—"}</TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              (train.status ?? "active") === "active"
                                ? "border-[#D6B477]/50 text-[#A9813F] dark:text-[#D6B477]"
                                : ""
                            }
                          >
                            {train.status ?? "active"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <TrainActions train={train} onRefresh={() => void loadTrains()} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="space-y-3 md:hidden">
                {filteredTrains.map((train) => (
                  <div key={String(train._id)} className="rounded-xl border border-border p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium">{train.trainName ?? train.name ?? "—"}</p>
                        <p className="text-xs text-muted-foreground">{train.trainNumber ?? train.number ?? "—"}</p>
                      </div>
                      <TrainActions train={train} onRefresh={() => void loadTrains()} />
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {train.fromStation ?? "—"} → {train.toStation ?? train.destination ?? "—"}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <Badge variant="outline" className="capitalize">{train.trainType ?? "—"}</Badge>
                      <span>{train.departureTime ?? "—"} – {train.arrivalTime ?? "—"}</span>
                      <span>{train.totalSeats ?? train.capacity ?? "—"} seats</span>
                      <Badge variant="outline">{train.status ?? "active"}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
