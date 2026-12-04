/** Shared types for the Manage Trains dashboard page. */
export interface TrainRow {
  _id: string;
  trainName?: string;
  name?: string;
  trainNumber?: string;
  number?: string;
  trainType?: string;
  fromStation?: string;
  toStation?: string;
  destination?: string;
  departureTime?: string;
  arrivalTime?: string;
  totalSeats?: number;
  capacity?: number;
  status?: string;
}

export interface TrainFilterState {
  searchName: string;
  searchNumber: string;
  searchFrom: string;
  searchTo: string;
  trainType: string;
  status: string;
  fromStation: string;
  toStation: string;
}

export const emptyTrainFilters: TrainFilterState = {
  searchName: "",
  searchNumber: "",
  searchFrom: "",
  searchTo: "",
  trainType: "all",
  status: "all",
  fromStation: "all",
  toStation: "all",
};
