// routes/order.js
const express = require('express');
const router = express.Router();
const { isAuthenticated, isTruckOwner, isCustomer } = require('../middleware/auth');
const orderController = require('../controllers/orderController');

// ====================================
// CUSTOMER ROUTES
// ====================================
// Place order
router.post('/new', isAuthenticated, isCustomer, orderController.placeOrder);

// View my orders
router.get('/myOrders', isAuthenticated, isCustomer, orderController.viewMyOrders);

// View order details
router.get('/details/:orderId', isAuthenticated, isCustomer, orderController.viewOrderDetails);

// ====================================
// TRUCK OWNER ROUTES
// ====================================
// View truck's orders
router.get('/truckOrders', isAuthenticated, isTruckOwner, orderController.viewTruckOrders);

// View order details (truck owner)
router.get('/truckOwner/:orderId', isAuthenticated, isTruckOwner, orderController.viewTruckOrderDetails);

// Update order status
router.put('/updateStatus/:orderId', isAuthenticated, isTruckOwner, orderController.updateOrderStatus);

module.exports = router;