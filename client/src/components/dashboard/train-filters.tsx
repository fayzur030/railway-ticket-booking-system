"use client";

import { RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TrainFilterState } from "@/lib/train";

type Props = {
  filters: TrainFilterState;
  stations: string[];
  onChange: (key: keyof TrainFilterState, value: string | null) => void;
  onClear: () => void;
};

/** Search fields and dropdown filters for the train table. */
export function TrainFilters({ filters, stations, onChange, onClear }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-1.5">
          <Label htmlFor="searchName">Search by Train Name</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="searchName"
              placeholder="e.g. Express"
              value={filters.searchName}
              onChange={(event) => onChange("searchName", event.target.value)}
              className="h-9 pl-9"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="searchNumber">Search by Train Number</Label>
          <Input
            id="searchNumber"
            placeholder="e.g. 701"
            value={filters.searchNumber}
            onChange={(event) => onChange("searchNumber", event.target.value)}
            className="h-9"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="searchFrom">Starting Station</Label>
          <Input
            id="searchFrom"
            placeholder="Search origin"
            value={filters.searchFrom}
            onChange={(event) => onChange("searchFrom", event.target.value)}
            className="h-9"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="searchTo">Destination Station</Label>
          <Input
            id="searchTo"
            placeholder="Search destination"
            value={filters.searchTo}
            onChange={(event) => onChange("searchTo", event.target.value)}
            className="h-9"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-1.5">
          <Label>Train Type</Label>
          <Select value={filters.trainType} onValueChange={(value) => onChange("trainType", value)}>
            <SelectTrigger className="h-9 w-full"><SelectValue>{filters.trainType === "all" ? "All types" : filters.trainType}</SelectValue></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="intercity">Intercity</SelectItem>
              <SelectItem value="mail">Mail</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Status</Label>
          <Select value={filters.status} onValueChange={(value) => onChange("status", value)}>
            <SelectTrigger className="h-9 w-full"><SelectValue>{filters.status === "all" ? "All statuses" : filters.status}</SelectValue></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Filter by Origin</Label>
          <Select value={filters.fromStation} onValueChange={(value) => onChange("fromStation", value)}>
            <SelectTrigger className="h-9 w-full"><SelectValue>{filters.fromStation === "all" ? "All stations" : filters.fromStation}</SelectValue></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All stations</SelectItem>
              {stations.map((station) => (
                <SelectItem key={station} value={station}>{station}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Filter by Destination</Label>
          <Select value={filters.toStation} onValueChange={(value) => onChange("toStation", value)}>
            <SelectTrigger className="h-9 w-full"><SelectValue>{filters.toStation === "all" ? "All stations" : filters.toStation}</SelectValue></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All stations</SelectItem>
              {stations.map((station) => (
                <SelectItem key={station} value={station}>{station}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Button variant="outline" size="sm" onClick={onClear} className="rounded-full">
          <RotateCcw className="size-3.5" /> Clear Filters
        </Button>
      </div>
    </div>
  );
}
