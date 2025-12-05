// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// ====================================
// MIDDLEWARE
// ====================================
app.use(cors({
  origin: 'http://localhost:5173', // Adjust if your frontend runs on different port
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ====================================
// IMPORT ROUTES
// ====================================
const authRoutes = require('./routes/auth');
const menuItemRoutes = require('./routes/menuItem');
const truckRoutes = require('./routes/trucks');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/order');

// ====================================
// MOUNT ROUTES
// ====================================
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/menuItem', menuItemRoutes);
app.use('/api/v1/trucks', truckRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/order', orderRoutes);

// ====================================
// HOME ROUTE
// ====================================
app.get('/', (req, res) => {
  res.json({
    message: 'GIU Food Truck Management System API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      menuItems: '/api/v1/menuItem',
      trucks: '/api/v1/trucks',
      cart: '/api/v1/cart',
      orders: '/api/v1/order'
    },
    documentation: 'Check project milestone document for API details'
  });
});

// ====================================
// 404 HANDLER
// ====================================
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    path: req.path,
    method: req.method
  });
});

// ====================================
// ERROR HANDLING MIDDLEWARE
// ====================================
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// ====================================
// START SERVER
// ====================================
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 GIU Food Truck Management System');
  console.log('='.repeat(50));
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}`);
  console.log('='.repeat(50));
  console.log('\n📍 Available Routes:');
  console.log('   • Menu Items: http://localhost:${PORT}/api/v1/menuItem');
  console.log('   • Trucks:     http://localhost:${PORT}/api/v1/trucks');
  console.log('   • Cart:       http://localhost:${PORT}/api/v1/cart');
  console.log('   • Orders:     http://localhost:${PORT}/api/v1/order');
  console.log('\n💡 Press Ctrl+C to stop the server\n');
});

// ====================================
// GRACEFUL SHUTDOWN
// ====================================
process.on('SIGTERM', () => {
  console.log('\n👋 SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('✅ HTTP server closed');
    process.exit(0);
  });
});
