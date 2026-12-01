import express, { type Express, type Request, type Response } from 'express'
import { trainsRouter } from './models/trains/train.routes.js'
import router from './routes/index.js'

const app: Express = express()

app.use(express.json())

app.use('/api/v1', router)

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
})

export default app
