import { Router } from 'express'
import { trainsRouter } from '../models/trains/train.routes.js'

const router = Router()

router.use('/trains', trainsRouter)

export default router
