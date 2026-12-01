import { Router } from 'express'
import trainController from './train.controller.js'
export const trainsRouter = Router()

trainsRouter.get('/', trainController.getAllTrains)
