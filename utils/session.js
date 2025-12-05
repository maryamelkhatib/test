// utils/session.js
const db = require('../connectors/db');

/**
 * Get current user from session token
 * @param {string} token - Session token from cookie
 * @returns {object|null} User object with session info
 */
async function getUser(token) {
  try {
    if (!token) {
      return null;
    }

    // Join Sessions with Users to get full user info
    const result = await db('FoodTruck.Sessions as s')
      .join('FoodTruck.Users as u', 's.userId', 'u.userId')
      .leftJoin('FoodTruck.Trucks as t', 'u.userId', 't.ownerId')
      .select(
        's.id',
        's.userId',
        's.token',
        's.expiresAt',
        'u.name',
        'u.email',
        'u.password',
        'u.role',
        'u.birthDate',
        't.truckId'
      )
      .where('s.token', token)
      .where('s.expiresAt', '>', new Date())
      .first();

    return result || null;
  } catch (error) {
    console.error('Error in getUser:', error);
    return null;
  }
}

module.exports = { getUser };