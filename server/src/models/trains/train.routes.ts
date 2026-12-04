import { Router } from 'express'
import { requireAuth, requireTrainManager } from '../../middleware/auth.middleware.js'
import trainController from './train.controller.js'

export const trainsRouter = Router()

// Public passenger search — no login required.
trainsRouter.get('/public', trainController.getPublicTrains)
// Management list — Admin / Operator only.
trainsRouter.get('/', requireAuth, requireTrainManager, trainController.getAllTrains)
trainsRouter.post('/', requireAuth, requireTrainManager, trainController.addTrain)
