import type { HttpError } from '../../types/index.js'
import type { TrainSearchQuery } from '../../validators/train-search.validator.js'
import type { TrainInput } from '../../validators/train.validator.js'
import { Train, trainsCollection } from './train.model.js'

const loadTrains = async (): Promise<Train[]> => {
  return trainsCollection.find().toArray()
}

/** Creates a train with automatic timestamps and a unique train number. */
const createTrain = async (input: TrainInput): Promise<Train> => {
  // Partial index: older demo trains have no trainNumber, so they are ignored.
  await trainsCollection.createIndex(
    { trainNumber: 1 },
    { unique: true, partialFilterExpression: { trainNumber: { $type: "string" } } }
  )

  const now = new Date().toISOString()
  const train: Train = { ...input, createdAt: now, updatedAt: now }

  try {
    const result = await trainsCollection.insertOne(train)
    return { ...train, _id: result.insertedId }
  } catch (error) {
    // MongoDB duplicate-key error means this train number is already used.
    if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
      const conflict = new Error(`Train number ${input.trainNumber} already exists`) as HttpError
      conflict.statusCode = 409
      conflict.code = 'DUPLICATE_TRAIN_NUMBER'
      throw conflict
    }
    throw error
  }
}

/** Normalized train shape returned by the public passenger search endpoint. */
export interface PublicTrain {
  id: string
  trainName: string
  trainNumber: string
  trainType: string
  fromStation: string
  toStation: string
  departureTime: string
  arrivalTime: string
  availableSeats: number
  classes: string[]
  fare: number
  status: string
  journeyDate?: string
}

/** Public browse list — no auth required, read-only. */
const loadPublicTrains = async (): Promise<PublicTrain[]> => {
  const trains = await loadTrains()
  return trains.map((train) => ({
    id: String(train._id),
    trainName: train.trainName ?? train.name ?? 'Unnamed train',
    trainNumber: train.trainNumber ?? train.number ?? '—',
    trainType: train.trainType ?? 'intercity',
    fromStation: train.fromStation ?? '—',
    toStation: train.toStation ?? train.destination ?? '—',
    departureTime: train.departureTime ?? '—',
    arrivalTime: train.arrivalTime ?? '—',
    availableSeats:
      (train.totalSeats ?? train.capacity ?? 0) - (train.confirmedCount ?? 0),
    classes: train.fare
      ? ['Shovon', 'Shovon Chair', 'First Class', 'AC']
      : [train.trainType ?? 'intercity'],
    fare: train.fare?.shovon ?? 0,
    status: train.status ?? 'active',
    journeyDate: train.journeyDate,
  }))
}

/** Normalizes station names so Chittagong / Chattogram match Chattagram. */
const stationKey = (value: string) => {
  const key = value.toLowerCase().replace(/[^a-z]/g, '')
  if (key === 'chittagong' || key === 'chattogram') return 'chattagram'
  return key
}

/** Returns only active trains for the requested route and journey date. */
const searchPublicTrains = async (query: TrainSearchQuery): Promise<PublicTrain[]> => {
  const trains = await loadPublicTrains()
  const from = stationKey(query.from)
  const to = stationKey(query.to)

  return trains.filter((train) => {
    const trainFrom = stationKey(train.fromStation)
    const trainTo = stationKey(train.toStation)
    const fromMatches = trainFrom === from || trainFrom.includes(from)
    const toMatches = trainTo === to || trainTo.includes(to)
    const dateMatches = !train.journeyDate || train.journeyDate === query.date
    return train.status === 'active' && fromMatches && toMatches && dateMatches
  })
}

export default {
  loadTrains,
  createTrain,
  loadPublicTrains,
  searchPublicTrains,
}
