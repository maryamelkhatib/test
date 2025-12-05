// routes/menuItem.js
const express = require('express');
const router = express.Router();
const { isAuthenticated, isTruckOwner, isCustomer } = require('../middleware/auth');
const menuItemController = require('../controllers/menuItemController');

// ====================================
// TRUCK OWNER ROUTES
// ====================================
// Create menu item
router.post('/new', isAuthenticated, isTruckOwner, menuItemController.createMenuItem);

// View my menu items
router.get('/view', isAuthenticated, isTruckOwner, menuItemController.viewMyMenuItems);

// View specific menu item
router.get('/view/:itemId', isAuthenticated, isTruckOwner, menuItemController.viewMenuItem);

// Edit menu item
router.put('/edit/:itemId', isAuthenticated, isTruckOwner, menuItemController.editMenuItem);

// Delete menu item
router.delete('/delete/:itemId', isAuthenticated, isTruckOwner, menuItemController.deleteMenuItem);

// ====================================
// CUSTOMER ROUTES
// ====================================
// View truck's menu
router.get('/truck/:truckId', isAuthenticated, isCustomer, menuItemController.viewTruckMenu);

// Search menu by category
router.get('/truck/:truckId/category/:category', isAuthenticated, isCustomer, menuItemController.searchByCategory);

module.exports = router;