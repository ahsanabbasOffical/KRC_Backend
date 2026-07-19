// src/config/db.ts
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/krc_platform';

export const connectDB = async () => {
  try {
    if (mongoose.connection.readyState >= 1) return;
    
    await mongoose.connect(MONGODB_URI);
    console.log('🍃 MongoDB Database connection established successfully.');
  } catch (error) {
    console.error('❌ Database connection critical failure:', error);
    process.exit(1);
  }
};