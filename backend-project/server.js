const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/suppliers', require('./routes/supplier'));
app.use('/api/shipments', require('./routes/shipment'));
app.use('/api/deliveries', require('./routes/delivery'));
app.use('/api/reports', require('./routes/reports'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'SCMS Backend API is running!', status: 'OK' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 SCMS Backend running on http://localhost:${PORT}`);
  console.log(`📋 API endpoints:`);
  console.log(`   POST /api/auth/login`);
  console.log(`   POST /api/auth/register`);
  console.log(`   GET  /api/suppliers`);
  console.log(`   GET  /api/shipments`);
  console.log(`   GET  /api/deliveries`);
  console.log(`   GET  /api/reports?type=daily|weekly|monthly\n`);
});
