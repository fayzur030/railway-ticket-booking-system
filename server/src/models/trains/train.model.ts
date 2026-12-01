import type { ObjectId } from 'mongodb'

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
  createdAt: Date
  updatedAt: Date
}
