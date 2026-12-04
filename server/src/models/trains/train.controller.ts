import type { Request, Response, NextFunction } from 'express'
import { validateTrainInput } from '../../validators/train.validator.js'
import { validateTrainSearch } from '../../validators/train-search.validator.js'
import trainService from './train.service.js'

const getAllTrains = async (_req: Request, res: Response) => {
  const data = await trainService.loadTrains()
  res.send({
    success: true,
    data,
  })
}

/** Public read-only train list for passenger search. */
const getPublicTrains = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const hasQuery = Boolean(req.query.from || req.query.to || req.query.date)
    if (!hasQuery) {
      // Used to populate station dropdowns — no search applied yet.
      res.json({ success: true, data: await trainService.loadPublicTrains() })
      return
    }

    const search = validateTrainSearch(req.query as Record<string, unknown>)
    const data = await trainService.searchPublicTrains(search)
    res.json({ success: true, data, meta: search })
  } catch (error) {
    next(error)
  }
}

const addTrain = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const input = validateTrainInput(req.body)
    const train = await trainService.createTrain(input)
    res.status(201).json({
      success: true,
      data: train,
    })
  } catch (error) {
    next(error)
  }
}

export default {
  getAllTrains,
  getPublicTrains,
  addTrain,
}
