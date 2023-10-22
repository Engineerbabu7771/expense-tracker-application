import mongoose from 'mongoose'

export const databaseConnect = () => {
  mongoose
    .connect(
      'REDACTED_MONGODB_URI'
    )
    .then(() => console.log('Connected to MongoDB'))
}
