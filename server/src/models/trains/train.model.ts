import type { ObjectId } from 'mongodb'
import { db } from '../../config/db.js'

export interface Train {
  _id?: string
  name: string
  image: string
  number: string
  destination: string
  departureTime: string
  arrivalTime: string
  timezone: string
  capacity: number
  fare: {
    shovon: number
    shovonChair: number
    firstClass: number
    ac: number
  }
  confirmedCount: number
  createdAt: string
  updatedAt: string
}

export const trainsCollection = db.collection<Train>('trains')
