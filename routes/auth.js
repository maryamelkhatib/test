// routes/auth.js
const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const authController = require('../controllers/authController');

// Public routes (no authentication required)
router.post('/signup', authController.signup);
router.post('/login', authController.login);

// Protected routes (authentication required)
router.post('/logout', isAuthenticated, authController.logout);
router.get('/me', isAuthenticated, authController.me);

module.exports = router;