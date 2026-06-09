import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import dns from 'dns';

// Override DNS servers to public DNS to resolve MongoDB Atlas SRV issues
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Import Route Handlers and Middlewares
import productRoutes from './routes/productRoutes.js';
import authRoutes from './routes/authRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import errorHandler from './middleware/errorHandler.js';

// Initialize dotenv environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Resolve __dirname in ES Modules context
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors());
app.use(express.json());

// Base status route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: "Bazario API running ✓",
    version: "1.0.0"
  });
});

// API Prefix routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  const clientBuildPath = path.join(__dirname, '../client/dist');
  app.use(express.static(clientBuildPath));

  // Catch-all route to serve the React frontend app index.html for any client-side routes
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(clientBuildPath, 'index.html'));
  });
} else {
  // Catch-all route for development showing 404 for unknown endpoints
  app.use('*', (req, res, next) => {
    res.status(404);
    next(new Error(`Endpoint not found: ${req.method} ${req.originalUrl}`));
  });
}

// Global Error Handler Middleware (MUST be registered last)
app.use(errorHandler);

// Database connection helper
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri || mongoUri.includes('your_mongodb_atlas_uri_here')) {
    console.error('\n❌ ERROR: MongoDB URI is not configured.');
    console.error('   Please provide a valid MONGO_URI in server/.env\n');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('💚 MongoDB connected successfully.');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1); // Exit process on database connection failure
  }
};

// Start the server
app.listen(PORT, async () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  await connectDB();
});

