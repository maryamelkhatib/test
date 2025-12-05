// middleware/auth.js
const { getUser } = require('../utils/session');

/**
 * Middleware to check if user is authenticated
 */
async function isAuthenticated(req, res, next) {
  try {
    const token = req.cookies.token;
    
    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const user = await getUser(token);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid or expired session' });
    }

    // Attach user to request object
    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
}

/**
 * Middleware to check if user is a truck owner
 */
function isTruckOwner(req, res, next) {
  if (req.user.role !== 'truckOwner') {
    return res.status(403).json({ error: 'Access denied: Truck owner only.' });
  }
  next();
}

/**
 * Middleware to check if user is a customer
 */
function isCustomer(req, res, next) {
  if (req.user.role !== 'customer') {
    return res.status(403).json({ error: 'Access denied: Customer only.' });
  }
  next();
}

module.exports = {
  isAuthenticated,
  isTruckOwner,
  isCustomer
};