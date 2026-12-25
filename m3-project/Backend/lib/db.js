import mongoose from 'mongoose'

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.warn('Skipping MongoDB connection: MONGODB_URI is not configured.')
    return false
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected.')
    return true
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    return false
  }
}

export default connectDB
