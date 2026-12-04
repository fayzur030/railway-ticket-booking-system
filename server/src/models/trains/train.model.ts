import type { ObjectId } from 'mongodb'
import { db } from '../../config/db.js'

export type TrainType = 'intercity' | 'mail'
export type TrainStatus = 'active' | 'inactive'

/** Shape of a train document stored in the existing `trains` collection. */
export interface Train {
  _id?: ObjectId | string
  trainName: string
  trainNumber: string
  trainType: TrainType
  fromStation: string
  toStation: string
  departureTime: string
  arrivalTime: string
  totalSeats: number
  status: TrainStatus
  createdAt: string
  updatedAt: string

  // Older demo documents may still have these fields — kept optional so the
  // existing "get all trains" endpoint keeps working.
  name?: string
  image?: string
  number?: string
  destination?: string
  timezone?: string
  capacity?: number
  journeyDate?: string
  fare?: {
    shovon: number
    shovonChair: number
    firstClass: number
    ac: number
  }
  confirmedCount?: number
}

export const trainsCollection = db.collection<Train>('trains')
