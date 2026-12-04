import type { Request, Response, NextFunction } from 'express'
import { validateTrainInput } from '../../validators/train.validator.js'
import trainService from './train.service.js'

const getAllTrains = async (_req: Request, res: Response) => {
  const data = await trainService.loadTrains()
  res.send({
    success: true,
    data,
  })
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
  addTrain,
}
