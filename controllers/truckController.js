// controllers/truckController.js
const db = require('../connectors/db');

/**
 * View all available trucks (Customer)
 */
async function viewAllTrucks(req, res) {
  try {
    const trucks = await db('FoodTruck.Trucks')
      .where({ truckStatus: 'available', orderStatus: 'available' })
      .orderBy('truckId', 'asc');

    res.status(200).json(trucks);
  } catch (error) {
    console.error('Error fetching trucks:', error);
    res.status(500).json({ error: 'Failed to fetch trucks' });
  }
}

/**
 * View my truck info (Truck Owner)
 */
async function viewMyTruck(req, res) {
  try {
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(404).json({ error: 'You do not have a truck' });
    }

    const truck = await db('FoodTruck.Trucks')
      .where({ truckId: truckId })
      .first();

    if (!truck) {
      return res.status(404).json({ error: 'Truck not found' });
    }

    res.status(200).json(truck);
  } catch (error) {
    console.error('Error fetching truck:', error);
    res.status(500).json({ error: 'Failed to fetch truck' });
  }
}

/**
 * Update truck order availability (Truck Owner)
 */
async function updateOrderStatus(req, res) {
  try {
    const { orderStatus } = req.body;
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck' });
    }

    // Validate orderStatus
    if (!['available', 'unavailable'].includes(orderStatus)) {
      return res.status(400).json({ error: 'Invalid order status' });
    }

    await db('FoodTruck.Trucks')
      .where({ truckId: truckId })
      .update({ orderStatus: orderStatus });

    res.status(200).json({ message: 'truck order status updated successfully' });
  } catch (error) {
    console.error('Error updating truck status:', error);
    res.status(500).json({ error: 'Failed to update truck status' });
  }
}

module.exports = {
  viewAllTrucks,
  viewMyTruck,
  updateOrderStatus
};