import { Train, trainsCollection } from './train.model.js'

const loadTrains = async (): Promise<Train[]> => {
  const data = await trainsCollection.find().toArray()
  return data
}
export default {
  loadTrains,
}
