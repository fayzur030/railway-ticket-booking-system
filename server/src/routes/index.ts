import { Router } from 'express'
import { trainsRouter } from '../models/trains/train.routes.js'
import { paymentsRouter } from '../models/payments/payment.routes.js'

const router = Router()

router.use('/trains', trainsRouter)
router.use('/payments', paymentsRouter)

export default router
