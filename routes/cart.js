// routes/cart.js
const express = require('express');
const router = express.Router();
const { isAuthenticated, isCustomer } = require('../middleware/auth');
const cartController = require('../controllers/cartController');

// ====================================
// CUSTOMER ROUTES (All cart operations)
// ====================================
// Add to cart
router.post('/new', isAuthenticated, isCustomer, cartController.addToCart);

// View cart
router.get('/view', isAuthenticated, isCustomer, cartController.viewCart);

// Update cart quantity
router.put('/edit/:cartId', isAuthenticated, isCustomer, cartController.updateCartQuantity);

// Remove from cart
router.delete('/delete/:cartId', isAuthenticated, isCustomer, cartController.removeFromCart);

module.exports = router;