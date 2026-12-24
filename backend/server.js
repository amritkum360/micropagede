const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const websiteRoutes = require('./routes/websites');
const domainRoutes = require('./routes/domains');
const subscriptionRoutes = require('./routes/subscriptions');
const razorpayRoutes = require('./routes/razorpay');
const sslRoutes = require('./routes/ssl');
const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const isVercel = Boolean(process.env.VERCEL);
const uploadsDir = isVercel ? '/tmp/uploads' : path.join(__dirname, 'uploads');

try {
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
} catch (err) {
  console.warn('Could not create uploads directory:', err.message);
}

// CORS (must run before any route / DB middleware so preflight OPTIONS always succeeds)
const corsOptions = {
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));
app.use('/uploads', express.static(uploadsDir));

// Cached MongoDB connection (safe for both Vercel serverless & persistent Node servers)
let cachedConn = global._mongooseConn || null;
let cachedPromise = global._mongoosePromise || null;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not set');
  }
  if (cachedConn && mongoose.connection.readyState === 1) {
    return cachedConn;
  }
  if (!cachedPromise) {
    cachedPromise = mongoose.connect(uri, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 8000,
    });
    global._mongoosePromise = cachedPromise;
  }
  try {
    cachedConn = await cachedPromise;
    global._mongooseConn = cachedConn;
    return cachedConn;
  } catch (err) {
    cachedPromise = null;
    global._mongoosePromise = null;
    throw err;
  }
};

// Health check (does not fail if DB is still connecting — reports live state)
app.get('/api/health', async (_req, res) => {
  let dbError = null;
  if (process.env.MONGODB_URI && mongoose.connection.readyState !== 1) {
    try {
      await connectDB();
    } catch (err) {
      dbError = err.message;
    }
  }
  const keyId = process.env.RAZORPAY_KEY_ID || '';
  const paymentMode =
    process.env.MOCK_PAYMENTS === 'true'
      ? 'mock'
      : keyId.startsWith('rzp_live_')
      ? 'razorpay_live'
      : keyId.startsWith('rzp_test_')
      ? 'razorpay_test'
      : 'unconfigured';
  res.json({
    ok: mongoose.connection.readyState === 1,
    hasMongoUri: Boolean(process.env.MONGODB_URI),
    mongoState: mongoose.connection.readyState,
    dbError,
    mockPayments: process.env.MOCK_PAYMENTS === 'true',
    paymentMode,
  });
});

// Ensure DB connection before API routes
app.use('/api', async (req, res, next) => {
  if (req.method === 'OPTIONS' || req.path === '/health') return next();
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    return res.status(500).json({
      message: 'Database connection failed',
      error: err.message,
    });
  }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/websites', websiteRoutes);
app.use('/api/domains', domainRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/razorpay', razorpayRoutes);
app.use('/api/ssl', sslRoutes);
app.use('/api', uploadRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ message: err.message || 'Internal server error' });
});

// Local / VPS / Render standalone startup
if (require.main === module) {
  const start = async () => {
    try {
      await connectDB();
      console.log('MongoDB connected');
      app.listen(PORT, () => {
        console.log(`Local backend running on http://localhost:${PORT}`);
        console.log(
          `Mode: MOCK_PAYMENTS=${process.env.MOCK_PAYMENTS === 'true'}, RAZORPAY_KEY_ID=${
            process.env.RAZORPAY_KEY_ID ? `${process.env.RAZORPAY_KEY_ID.slice(0, 12)}...` : 'MISSING'
          }`
        );
      });
    } catch (err) {
      console.error('Failed to connect to MongoDB:', err.message);
      console.error('Make sure MongoDB is running and MONGODB_URI is set in backend/.env');
      process.exit(1);
    }
  };
  start();
}

// Export Express app for Vercel Serverless Functions
module.exports = app;
