import { Router } from 'express'
import paymentController from './payment.Controller.js'

export const paymentsRouter = Router()
paymentsRouter.get('/', paymentController.getAllPayments)
