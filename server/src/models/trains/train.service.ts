import type { HttpError } from '../../types/index.js'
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

export default {
  loadTrains,
  createTrain,
}
