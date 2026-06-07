const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const seedDB = require('./utils/seed');
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'E-commerce Dashboard API is running 🚀' });
});
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  let mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    mongoUri = mongod.getUri();
    console.log('⚠️  ใช้ MongoDB Memory Server (dev mode)');
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected');

    await seedDB(mongoUri);

    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  } catch (err) {
    console.error('❌ MongoDB error:', err);
  }
};

startServer();