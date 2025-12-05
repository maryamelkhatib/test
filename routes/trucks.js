// routes/trucks.js
const express = require('express');
const router = express.Router();
const { isAuthenticated, isTruckOwner, isCustomer } = require('../middleware/auth');
const truckController = require('../controllers/truckController');

// ====================================
// CUSTOMER ROUTES
// ====================================
// View all available trucks
router.get('/view', isAuthenticated, isCustomer, truckController.viewAllTrucks);

// ====================================
// TRUCK OWNER ROUTES
// ====================================
// View my truck
router.get('/myTruck', isAuthenticated, isTruckOwner, truckController.viewMyTruck);

// Update order status
router.put('/updateOrderStatus', isAuthenticated, isTruckOwner, truckController.updateOrderStatus);

module.exports = router;