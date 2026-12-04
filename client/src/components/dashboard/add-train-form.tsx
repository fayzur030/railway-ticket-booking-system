"use client";

import { useState } from "react";
import { LoaderCircle, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TrainType = "intercity" | "mail";
type TrainStatus = "active" | "inactive";

const STATIONS = [
  "Dhaka",
  "Chattagram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Barisal",
  "Rangpur",
  "Comilla",
];

const emptyForm = {
  trainName: "",
  trainNumber: "",
  trainType: "intercity" as TrainType,
  fromStation: "",
  toStation: "",
  departureTime: "",
  arrivalTime: "",
  totalSeats: "",
  status: "active" as TrainStatus,
};

/** Add Train form — submits to the real /api/trains endpoint. */
export function AddTrainForm({ onCreated }: { onCreated: () => void }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof typeof form, value: string | null) => {
    setForm((current) => ({ ...current, [key]: value ?? "" }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.trainName.trim()) next.trainName = "Train name is required.";
    if (!form.trainNumber.trim()) next.trainNumber = "Train number is required.";
    if (!form.fromStation) next.fromStation = "Starting station is required.";
    if (!form.toStation) next.toStation = "Destination station is required.";
    if (form.fromStation && form.fromStation === form.toStation) {
      next.toStation = "Destination must be different from starting station.";
    }
    if (!form.departureTime) next.departureTime = "Departure time is required.";
    if (!form.arrivalTime) next.arrivalTime = "Arrival time is required.";
    if (!form.totalSeats || Number(form.totalSeats) <= 0) {
      next.totalSeats = "Enter a positive number of seats.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/trains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          trainNumber: form.trainNumber.trim(),
          totalSeats: Number(form.totalSeats),
        }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        toast.error(result?.error?.message ?? "Could not add the train.");
        return;
      }

      toast.success("Train added successfully.");
      setForm(emptyForm);
      setErrors({});
      onCreated();
    } catch {
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "h-10 rounded-xl";

  return (
    <Card className="rounded-2xl border-border shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">Add a New Train</CardTitle>
        <CardDescription>Fill in the details to add a train to the system.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="trainName">Train Name</Label>
            <Input id="trainName" placeholder="e.g. Sonar Bangla Express" value={form.trainName} onChange={(e) => set("trainName", e.target.value)} className={inputClass} />
            {errors.trainName && <p className="text-xs text-destructive">{errors.trainName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="trainNumber">Train Number</Label>
            <Input id="trainNumber" placeholder="e.g. SBE-101" value={form.trainNumber} onChange={(e) => set("trainNumber", e.target.value)} className={inputClass} />
            {errors.trainNumber && <p className="text-xs text-destructive">{errors.trainNumber}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="trainType">Train Type</Label>
            <Select value={form.trainType} onValueChange={(value) => set("trainType", value as TrainType)}>
              <SelectTrigger id="trainType" className="h-10 w-full rounded-xl">
                <SelectValue>{form.trainType === "intercity" ? "Intercity" : "Mail"}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="intercity">Intercity</SelectItem>
                <SelectItem value="mail">Mail</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={form.status} onValueChange={(value) => set("status", value as TrainStatus)}>
              <SelectTrigger id="status" className="h-10 w-full rounded-xl">
                <SelectValue>{form.status === "active" ? "Active" : "Inactive"}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fromStation">Starting Station</Label>
            <Select value={form.fromStation} onValueChange={(value) => set("fromStation", value)}>
              <SelectTrigger id="fromStation" className="h-10 w-full rounded-xl">
                <SelectValue>{form.fromStation || "Select station"}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {STATIONS.map((station) => (
                  <SelectItem key={station} value={station}>{station}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.fromStation && <p className="text-xs text-destructive">{errors.fromStation}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="toStation">Destination Station</Label>
            <Select value={form.toStation} onValueChange={(value) => set("toStation", value)}>
              <SelectTrigger id="toStation" className="h-10 w-full rounded-xl">
                <SelectValue>{form.toStation || "Select station"}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {STATIONS.map((station) => (
                  <SelectItem key={station} value={station}>{station}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.toStation && <p className="text-xs text-destructive">{errors.toStation}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="departureTime">Departure Time</Label>
            <Input id="departureTime" type="time" value={form.departureTime} onChange={(e) => set("departureTime", e.target.value)} className={inputClass} />
            {errors.departureTime && <p className="text-xs text-destructive">{errors.departureTime}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="arrivalTime">Arrival Time</Label>
            <Input id="arrivalTime" type="time" value={form.arrivalTime} onChange={(e) => set("arrivalTime", e.target.value)} className={inputClass} />
            {errors.arrivalTime && <p className="text-xs text-destructive">{errors.arrivalTime}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="totalSeats">Total Seats</Label>
            <Input id="totalSeats" type="number" min="1" placeholder="e.g. 480" value={form.totalSeats} onChange={(e) => set("totalSeats", e.target.value)} className={inputClass} />
            {errors.totalSeats && <p className="text-xs text-destructive">{errors.totalSeats}</p>}
          </div>

          <div className="flex items-end sm:col-span-2">
            <Button type="submit" disabled={submitting} className="h-10 w-full rounded-full bg-[#D6B477] font-semibold text-[#101C2C] hover:bg-[#E6C68F] sm:w-auto">
              {submitting ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" /> Adding Train...
                </>
              ) : (
                <>
                  <Plus className="size-4" /> Add Train
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
