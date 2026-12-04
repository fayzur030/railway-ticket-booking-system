import { Router } from 'express'
import { requireAuth, requireTrainManager } from '../../middleware/auth.middleware.js'
import trainController from './train.controller.js'

export const trainsRouter = Router()

trainsRouter.get('/', requireAuth, requireTrainManager, trainController.getAllTrains)
trainsRouter.post('/', requireAuth, requireTrainManager, trainController.addTrain)
