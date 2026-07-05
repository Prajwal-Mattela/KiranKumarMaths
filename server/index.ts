import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3001

const WHATSAPP_NUMBER = process.env.VITE_WHATSAPP_NUMBER || ''
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || ''

app.post('/api/book-trial', async (req, res) => {
  try {
    const { studentName, parentName, grade, phone, preferredTime } = req.body

    if (!studentName || !parentName || !grade || !phone) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const booking = {
      studentName,
      parentName,
      grade,
      phone,
      preferredTime: preferredTime || 'Not specified',
      timestamp: new Date().toISOString(),
    }

    console.log('New Booking Received:', booking)

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    return res.status(200).json({
      success: true,
      message: 'Booking submitted successfully. We will contact you shortly.',
    })
  } catch (error) {
    console.error('Error processing booking:', error)
    return res.status(500).json({ error: 'Internal Server Error' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
