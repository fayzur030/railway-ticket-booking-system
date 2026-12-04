import type { HttpError } from '../types/index.js'
import type { TrainStatus, TrainType } from '../models/trains/train.model.js'

export interface TrainInput {
  trainName: string
  trainNumber: string
  trainType: TrainType
  fromStation: string
  toStation: string
  departureTime: string
  arrivalTime: string
  totalSeats: number
  status: TrainStatus
}

const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/

/** Validates the request body and returns a clean TrainInput. */
export function validateTrainInput(body: unknown): TrainInput {
  const value = (body ?? {}) as Record<string, unknown>
  const errors: string[] = []

  const text = (key: string) => String(value[key] ?? '').trim()

  const trainName = text('trainName')
  const trainNumber = text('trainNumber')
  const fromStation = text('fromStation')
  const toStation = text('toStation')
  const departureTime = text('departureTime')
  const arrivalTime = text('arrivalTime')
  const trainType = text('trainType') as TrainType
  const status = (text('status') || 'active') as TrainStatus
  const totalSeats = Number(value.totalSeats)

  if (!trainName) errors.push('trainName is required')
  if (!trainNumber) errors.push('trainNumber is required')
  else if (!/^[a-zA-Z0-9-]+$/.test(trainNumber)) errors.push('trainNumber may contain only letters, numbers and -')
  if (!fromStation) errors.push('fromStation is required')
  if (!toStation) errors.push('toStation is required')
  if (fromStation && toStation && fromStation === toStation) {
    errors.push('fromStation and toStation must be different')
  }
  if (!timePattern.test(departureTime)) errors.push('departureTime must use HH:MM')
  if (!timePattern.test(arrivalTime)) errors.push('arrivalTime must use HH:MM')
  if (trainType !== 'intercity' && trainType !== 'mail') {
    errors.push('trainType must be intercity or mail')
  }
  if (!Number.isInteger(totalSeats) || totalSeats <= 0) {
    errors.push('totalSeats must be a positive whole number')
  }
  if (status !== 'active' && status !== 'inactive') {
    errors.push('status must be active or inactive')
  }

  if (errors.length > 0) {
    const error = new Error(errors.join('; ')) as HttpError
    error.statusCode = 400
    error.code = 'VALIDATION_ERROR'
    throw error
  }

  return {
    trainName,
    trainNumber,
    trainType,
    fromStation,
    toStation,
    departureTime,
    arrivalTime,
    totalSeats,
    status,
  }
}
