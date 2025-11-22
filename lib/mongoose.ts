'use server';
import mongoose, { Connection } from 'mongoose';

let cachedConnection: Connection | null = null;

export async function connectToMongoDB() {
  if (cachedConnection) {
    console.log('Using cached MongoDB connection');
    return cachedConnection;
  }

  if (!process.env.MONGO_URL) {
    throw new Error('Please define the MONGO_URL environment variable');
  }

  try {
    if (process.env.NODE_ENV !== 'production') {
      mongoose.set('debug', { color: true });
    }

    const connection = await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000
    });

    cachedConnection = connection.connection;

    console.log('MongoDB connected:', cachedConnection.name);

    return cachedConnection;
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
}
