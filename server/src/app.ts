import express, { type Express, type Request, type Response } from 'express'
import { trainsRouter } from './models/trains/train.routes.js'
import router from './routes/index.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

const app: Express = express()

app.use(express.json())

app.use('/api/v1', router)
// Train management API used by the dashboard (same router, shorter prefix).
app.use('/api/trains', trainsRouter)

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
})

app.use(notFound)
app.use(errorHandler)

export default app
