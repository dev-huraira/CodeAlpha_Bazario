import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Initialize dotenv environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Main status route
app.get('/', (req, res) => {
  res.json({
    message: "Bazario API running ✓",
    version: "1.0.0"
  });
});

// A test API prefix route
app.get('/api', (req, res) => {
  res.json({
    message: "Welcome to Bazario API endpoints base ✓"
  });
});

// Database connection helper
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri || mongoUri.includes('your_mongodb_atlas_uri_here')) {
    console.warn('\n⚠️  MongoDB URI not configured or using default placeholder.');
    console.warn('   Please update MONGO_URI in server/.env to enable database features.\n');
    return;
  }
  
  try {
    await mongoose.connect(mongoUri);
    console.log('💚 MongoDB connected successfully.');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
  }
};

// Start the server
app.listen(PORT, async () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  await connectDB();
});
