import express from 'express'
import mongoose from 'mongoose'

const app = express()
const port = 8000
const mongoUri = 'mongodb://127.0.0.1:27017/octofit-tracker'

app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

async function startServer() {
  try {
    await mongoose.connect(mongoUri)
    console.log('MongoDB connected at', mongoUri)
    app.listen(port, '0.0.0.0', () => {
      console.log(`Backend running on http://0.0.0.0:${port}`)
    })
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error)
    process.exit(1)
  }
}

startServer()
