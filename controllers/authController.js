// controllers/authController.js
const db = require('../connectors/db');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

/**
 * Register a new user
 */
async function signup(req, res) {
  try {
    const { name, email, password, role, birthDate } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // Validate role
    if (role && !['customer', 'truckOwner'].includes(role)) {
      return res.status(400).json({ error: 'Role must be either customer or truck owner' });
    }

    // Check if user already exists
    const existingUser = await db('FoodTruck.Users')
      .where({ email: email })
      .first();

    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [newUser] = await db('FoodTruck.Users')
      .insert({
        name: name,
        email: email,
        password: hashedPassword,
        role: role || 'customer',
        birthDate: birthDate || null
      })
      .returning('*');

    res.status(201).json({
      message: 'user registered successfully',
      user: {
        userId: newUser.userId,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error('Error during signup:', error);
    res.status(500).json({ error: 'Failed to register new user' });
  }
}

/**n
 * Login user
 */
async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Find user
    const user = await db('FoodTruck.Users')
      .where({ email: email })
      .first();

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate session token
    const token = crypto.randomBytes(32).toString('hex');

    // Calculate expiry (7 days from now)
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    // Create session
    await db('FoodTruck.Sessions').insert({
      userId: user.userId,
      token: token,
      expiresAt: expiresAt
    });

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: 'lax'
    });

    res.status(200).json({
      message: 'Login successful',
      user: {
        userId: user.userId,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token: token // Include token in response for Thunder Client testing
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
}

/**
 * Logout user
 */
async function logout(req, res) {
  try {
    const token = req.cookies.token;

    if (token) {
      // Delete session from database
      await db('FoodTruck.Sessions')
        .where({ token: token })
        .del();
    }

    // Clear cookie
    res.clearCookie('token');

    res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Error during logout:', error);
    res.status(500).json({ error: 'Failed to logout' });
  }
}

/**
 * Get current user info
 */
async function me(req, res) {
  try {
    const user = req.user;

    res.status(200).json({
      userId: user.userId,
      name: user.name,
      email: user.email,
      role: user.role,
      birthDate: user.birthDate,
      truckId: user.truckId || null
    });
  } catch (error) {
    console.error('Error fetching user info:', error);
    res.status(500).json({ error: 'Failed to fetch user info' });
  }
}

module.exports = {
  signup,
  login,
  logout,
  me
};