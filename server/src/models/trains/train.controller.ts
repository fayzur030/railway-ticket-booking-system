import { Request, Response } from 'express'
import trainService from './train.service.js'

export const getAllTrains = async (req: Request, res: Response) => {
  const data = await trainService.loadTrains()
  res.send({
    data: data,
  })
}

export default {
  getAllTrains,
}
