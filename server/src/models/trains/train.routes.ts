import express, { type Request, type Response } from 'express'
import trainController from './train.controller.js'
export const trainsRouter = express.Router()

trainsRouter.get('/', trainController.getAllTrains)
