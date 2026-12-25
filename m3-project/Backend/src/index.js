import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from '../lib/db.js'
import postRoutes from '../routes/postRoutes.js'

const app = express()
const port = Number(process.env.PORT) || 5000

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Agency Support API is running.',
    endpoints: ['/api/health', '/api/message', '/api/posts'],
  })
})

app.get('/api/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'API is healthy.' })
})

app.get('/api/message', (_req, res) => {
  res.status(200).json({ text: 'Hello from Express!' })
})

app.use('/api/posts', postRoutes)

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` })
})

app.use((error, _req, res, _next) => {
  console.error('API error:', error)
  res.status(500).json({ success: false, message: 'Internal server error.' })
})

app.listen(port, () => {
  console.log(`Backend API is running at http://localhost:${port}`)
  if (process.env.MONGODB_URI) {
    connectDB()
  } else {
    console.warn('MONGODB_URI is not set. The API is running, but database routes will not work yet.')
  }
})
