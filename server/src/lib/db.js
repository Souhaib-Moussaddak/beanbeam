import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI is required');

export async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(uri);
  console.log('[db] connected:', mongoose.connection.name);
}
