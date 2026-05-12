import { MongoClient, Db } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-resume-builder';
const client = new MongoClient(uri);

let db: Db | null = null;
let isConnecting = false;

export const connectDB = async (): Promise<void> => {
  if (isConnecting) {
    console.log('Database connection already in progress...');
    return;
  }
  
  isConnecting = true;
  try {
    await client.connect();
    db = client.db();
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    db = null;
  } finally {
    isConnecting = false;
  }
};

export const getDB = (): Db => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB() first.');
  }
  return db;
};

export const closeDB = async (): Promise<void> => {
  try {
    await client.close();
    console.log('🔌 MongoDB connection closed');
    db = null;
  } catch (error) {
    console.error('❌ MongoDB close error:', error);
  }
};
