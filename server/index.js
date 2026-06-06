import dns from 'node:dns';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import User from './models/user.js';
import { starterProducts } from './data/starterProducts.js';

dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  }),
);
app.use(express.json({ limit: '1mb' }));

const cleanProductPayload = (body) => ({
  name: String(body.name || '').trim(),
  brand: String(body.brand || '').trim(),
  category: String(body.category || '').trim(),
  price: Number(body.price),
  stock: Number(body.stock),
  rating: Number(body.rating),
  badge: String(body.badge || '').trim(),
  movement: String(body.movement || '').trim(),
  caseSize: String(body.caseSize || '').trim(),
  waterResistance: String(body.waterResistance || '').trim(),
  description: String(body.description || '').trim(),
  image: String(body.image || '').trim(),
});

const getErrorMessage = (error) => {
  if (error?.name === 'ValidationError') {
    return Object.values(error.errors)
      .map((item) => item.message)
      .join(' ');
  }

  if (error?.code === 11000) {
    return 'This email is already registered. Please login instead.';
  }

  return error?.message || 'Something went wrong.';
};

app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'WatchStore API is running successfully.',
    frontend: 'http://localhost:5173',
    routes: {
      health: 'GET http://localhost:5000/api/health',
      products: 'GET http://localhost:5000/api/products',
      addProduct: 'POST http://localhost:5000/api/products',
      users: 'GET http://localhost:5000/api/users',
      register: 'POST http://localhost:5000/api/users',
      login: 'POST http://localhost:5000/api/auth/login',
    },
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'WatchStore API is running.' });
});

app.get('/api/products', async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: getErrorMessage(error) });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = await Product.create(cleanProductPayload(req.body));
    res.status(201).json({ success: true, message: 'Product added successfully.', data: product });
  } catch (error) {
    res.status(400).json({ success: false, message: getErrorMessage(error) });
  }
});

app.get('/api/users', async (_req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, count: users.length, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: getErrorMessage(error) });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, fullName, email, password, phone } = req.body;
    const finalName = String(fullName || name || '').trim();
    const finalEmail = String(email || '').trim().toLowerCase();

    if (!finalName || !finalEmail || !password) {
      return res.status(400).json({
        success: false,
        message: 'Full name, email and password are required.',
      });
    }

    const existingUser = await User.findOne({ email: finalEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'This email is already registered. Please login instead.',
      });
    }

    const user = await User.create({
      fullName: finalName,
      email: finalEmail,
      password,
      phone: String(phone || '').trim(),
    });

    console.log(`✅ New user saved to MongoDB: ${finalEmail}`);

    res.status(201).json({
      success: true,
      message: 'User registered successfully and saved in MongoDB.',
      data: user,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: getErrorMessage(error) });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password. Please register first if you do not have an account.',
      });
    }

    res.json({
      success: true,
      message: 'Login successful.',
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: getErrorMessage(error) });
  }
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

const startServer = async () => {
  try {
    if (!MONGODB_URI) {
      throw new Error('MONGODB_URI is missing. Create server/.env and add your MongoDB connection string.');
    }

    await mongoose.connect(MONGODB_URI);

    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(starterProducts);
      console.log('✅ Demo watch products inserted into MongoDB.');
    }

    app.listen(PORT, () => {
      console.log(`✅ WatchStore API running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Server failed to start:', getErrorMessage(error));
    process.exit(1);
  }
};

startServer();
