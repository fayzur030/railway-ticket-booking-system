"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Search,
  Ticket,
  TrainFront,
  TriangleAlert,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type PublicTrain = {
  id: string;
  trainName: string;
  trainNumber: string;
  trainType: string;
  fromStation: string;
  toStation: string;
  departureTime: string;
  arrivalTime: string;
  availableSeats: number;
  classes: string[];
  fare: number;
  status: string;
};

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const durationBetween = (departure: string, arrival: string) => {
  if (!departure || !arrival || departure === "—" || arrival === "—") return "—";
  const diff = (toMinutes(arrival) - toMinutes(departure) + 1440) % 1440;
  return `${Math.floor(diff / 60)}h ${diff % 60}m`;
};

function TrainResultCard({
  train,
  selected,
  onBook,
}: {
  train: PublicTrain;
  selected: boolean;
  onBook: () => void;
}) {
  return (
    <Card className={`rounded-2xl border-border shadow-sm transition-shadow hover:shadow-md ${selected ? "ring-2 ring-chart-2" : ""}`}>
      <CardContent className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">{train.trainName}</h3>
            <p className="text-sm text-muted-foreground">Train No. {train.trainNumber}</p>
          </div>
          <Badge variant="outline" className="border-chart-2/50 capitalize text-chart-2">
            {train.trainType}
          </Badge>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-card-foreground">{train.departureTime}</p>
            <p className="truncate text-sm text-muted-foreground">{train.fromStation}</p>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-1 text-muted-foreground">
            <span className="text-xs">{durationBetween(train.departureTime, train.arrivalTime)}</span>
            <span className="flex w-16 items-center gap-1">
              <span className="size-2 rounded-full bg-chart-2" />
              <span className="h-px flex-1 bg-border" />
              <ArrowRight className="size-3 text-chart-2" />
            </span>
            <span className="text-xs">Direct</span>
          </div>
          <div className="min-w-0 flex-1 text-right">
            <p className="truncate text-base font-semibold text-card-foreground">{train.arrivalTime}</p>
            <p className="truncate text-sm text-muted-foreground">{train.toStation}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Ticket className="size-3.5 text-chart-2" /> {train.availableSeats} seats available
          </span>
          {train.classes.map((item) => (
            <Badge key={item} variant="secondary" className="capitalize">{item}</Badge>
          ))}
          <span className="ml-auto text-base font-bold text-chart-2">
            {train.fare > 0 ? `৳ ${train.fare}` : "Fare on request"}
          </span>
        </div>

        <Button
          onClick={onBook}
          className="mt-4 h-10 w-full rounded-full bg-primary font-semibold text-primary-foreground hover:bg-primary/85"
        >
          View Seats / Book Ticket
        </Button>
      </CardContent>
    </Card>
  );
}

function TrainSearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const fromParam = searchParams.get("from") ?? "";
  const toParam = searchParams.get("to") ?? "";
  const dateParam = searchParams.get("date") ?? "";

  const [from, setFrom] = useState(fromParam);
  const [to, setTo] = useState(toParam);
  const [date, setDate] = useState(dateParam);
  const [stationTrains, setStationTrains] = useState<PublicTrain[]>([]);
  const [results, setResults] = useState<PublicTrain[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const returnToastShown = useRef(false);

  const today = new Date().toISOString().slice(0, 10);
  const hasValidParams = Boolean(
    fromParam && toParam && dateParam &&
    fromParam.toLowerCase() !== toParam.toLowerCase() &&
    dateParam >= today
  );

  // URL is the source of truth — keep the form in sync with it.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFrom(fromParam);
      setTo(toParam);
      setDate(dateParam);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [fromParam, toParam, dateParam]);

  // Load all trains once for station suggestions.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      fetch("/api/trains/public")
        .then((response) => response.json().catch(() => null))
        .then((data) => {
          if (data?.success) setStationTrains(data.data ?? []);
        })
        .catch(() => undefined);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Fetch results whenever valid URL search parameters change.
  useEffect(() => {
    if (!hasValidParams) {
      const clearTimer = window.setTimeout(() => {
        setResults([]);
        setLoading(false);
      }, 0);
      return () => window.clearTimeout(clearTimer);
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError("");
      const query = new URLSearchParams({ from: fromParam, to: toParam, date: dateParam });
      fetch(`/api/trains/public?${query.toString()}`, { signal: controller.signal })
        .then(async (response) => {
          const data = await response.json().catch(() => null);
          if (!response.ok || !data?.success) {
            setError(data?.error?.message ?? "Could not load trains.");
            setResults([]);
            return;
          }
          setResults(data.data ?? []);
        })
        .catch((fetchError: unknown) => {
          if (fetchError instanceof Error && fetchError.name === "AbortError") return;
          setError("Could not reach the server. Please try again.");
          setResults([]);
        })
        .finally(() => setLoading(false));
    }, 0);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [fromParam, toParam, dateParam, hasValidParams]);

  // After login, highlight the train the passenger chose.
  useEffect(() => {
    const chosen = new URLSearchParams(window.location.search).get("train");
    if (chosen && !returnToastShown.current) {
      returnToastShown.current = true;
      setSelectedId(chosen);
      toast.success("You are signed in. Continue with this train.");
    }
  }, []);

  const stations = useMemo(() => {
    const values = stationTrains.flatMap((train) => [train.fromStation, train.toStation]);
    return Array.from(new Set(values.filter((value) => value && value !== "—"))).sort();
  }, [stationTrains]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");

    if (!from.trim() || !to.trim()) {
      setFormError("Please choose both a starting and a destination station.");
      return;
    }
    if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
      setFormError("Starting and destination stations must be different.");
      return;
    }
    if (!date) {
      setFormError("Please choose a journey date.");
      return;
    }
    if (date < today) {
      setFormError("Journey date cannot be in the past.");
      return;
    }

    router.push(`/trains?from=${encodeURIComponent(from.trim())}&to=${encodeURIComponent(to.trim())}&date=${date}`);
  };

  const handleBook = (train: PublicTrain) => {
    if (!session) {
      toast.info("Please sign in to continue booking.");
      const redirect = `/trains?train=${train.id}`;
      router.push(`/login?redirect=${encodeURIComponent(redirect)}`);
      return;
    }
    setSelectedId(train.id);
    toast.success("Train selected. Seat selection opens in the next step.");
  };

  const inputClass = "h-11 rounded-xl border-primary-foreground/25 bg-primary-foreground/10 pl-10 text-primary-foreground placeholder:text-primary-foreground/60";

  return (
    <div className="min-h-screen bg-background pb-16">
      <section className="bg-primary py-10 text-primary-foreground sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-wider text-primary-foreground/70 uppercase">
            Railway Ticket Booking
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Where would you like to go?</h1>
          <p className="mt-2 text-primary-foreground/75">Find your train and plan your next journey.</p>

          <form onSubmit={handleSubmit} className="mt-8 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/5 p-4 sm:p-6">
            <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_1fr_auto] md:items-end">
              <div className="space-y-2">
                <Label htmlFor="fromStation" className="text-primary-foreground/80">From Station</Label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary-foreground/70" />
                  <Input id="fromStation" list="station-options" placeholder="Departure station" value={from} onChange={(event) => setFrom(event.target.value)} className={inputClass} />
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                aria-label="Swap stations"
                onClick={() => { setFrom(to); setTo(from); }}
                className="mt-2 size-10 shrink-0 self-end rounded-full border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 md:mt-0"
              >
                <RefreshCw className="size-4" />
              </Button>

              <div className="space-y-2">
                <Label htmlFor="toStation" className="text-primary-foreground/80">To Station</Label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary-foreground/70" />
                  <Input id="toStation" list="station-options" placeholder="Destination station" value={to} onChange={(event) => setTo(event.target.value)} className={inputClass} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="journeyDate" className="text-primary-foreground/80">Journey Date</Label>
                <div className="relative">
                  <CalendarDays className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary-foreground/70" />
                  <Input id="journeyDate" type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} className={inputClass} />
                </div>
              </div>

              <Button type="submit" className="mt-2 h-11 rounded-full bg-primary-foreground px-7 font-semibold text-primary hover:bg-primary-foreground/85 md:mt-0">
                <Search className="size-4" /> Search Trains
              </Button>
            </div>

            <datalist id="station-options">
              {stations.map((station) => <option key={station} value={station} />)}
            </datalist>

            {formError && (
              <p className="mt-4 flex items-center gap-2 text-sm text-primary-foreground">
                <TriangleAlert className="size-4 text-destructive" /> {formError}
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        {hasValidParams && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Available Trains</h2>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <TrainFront className="size-4 text-chart-2" />
                {fromParam} → {toParam}
                <span className="flex items-center gap-1">
                  <Clock3 className="size-3.5" /> {dateParam}
                </span>
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={() => router.push("/trains")} className="rounded-full">
              Search again
            </Button>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-sm text-muted-foreground">
            <LoaderCircle className="size-4 animate-spin" /> Loading trains...
          </div>
        ) : error ? (
          <Card className="rounded-2xl border-destructive/30">
            <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
              <TriangleAlert className="size-8 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
              <Button variant="outline" size="sm" onClick={() => router.push(`/trains?from=${encodeURIComponent(fromParam)}&to=${encodeURIComponent(toParam)}&date=${dateParam}`)}>
                <RefreshCw className="size-4" /> Try again
              </Button>
            </CardContent>
          </Card>
        ) : !hasValidParams ? (
          <Card className="rounded-2xl border-border">
            <CardContent className="flex flex-col items-center gap-2 py-16 text-center">
              <TrainFront className="size-10 text-chart-2" />
              <p className="text-sm text-muted-foreground">Choose your route and date above to see available trains.</p>
            </CardContent>
          </Card>
        ) : results.length === 0 ? (
          <Card className="rounded-2xl border-border">
            <CardContent className="flex flex-col items-center gap-2 py-16 text-center">
              <Search className="size-9 text-chart-2" />
              <p className="text-sm font-medium text-foreground">No trains found</p>
              <p className="text-sm text-muted-foreground">Try another station or date.</p>
              <Button variant="outline" size="sm" className="mt-2 rounded-full" onClick={() => router.push("/trains")}>
                Search again
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {results.map((train) => (
              <TrainResultCard key={train.id} train={train} selected={selectedId === train.id} onBook={() => handleBook(train)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/** Public Train Search page — /trains (Navbar + Footer, no Dashboard). */
const Trains = () => {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-muted-foreground">Loading search...</div>}>
      <TrainSearchContent />
    </Suspense>
  );
};

export default Trains;
