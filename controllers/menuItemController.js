// controllers/menuItemController.js
const db = require('../connectors/db');

/**
 * Create a new menu item (Truck Owner only)
 */
async function createMenuItem(req, res) {
  try {
    const { name, price, description, category } = req.body;
    const truckId = req.user.truckId;

    // Validation
    if (!name || !price || !category) {
      return res.status(400).json({ error: 'Name, price, and category required' });
    }

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck to add menu items' });
    }

    // Insert menu item
    await db('FoodTruck.MenuItems').insert({
      truckId: truckId,
      name: name,
      description: description || null,
      price: price,
      category: category,
      status: 'available'
    });

    res.status(200).json({ message: 'menu item was created successfully' });
  } catch (error) {
    console.error('Error creating menu item:', error);
    res.status(500).json({ error: 'Failed to create menu item' });
  }
}

/**
 * View all menu items for truck owner's truck
 */
async function viewMyMenuItems(req, res) {
  try {
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck' });
    }

    const menuItems = await db('FoodTruck.MenuItems')
      .where({ truckId: truckId, status: 'available' })
      .orderBy('itemId', 'asc');

    res.status(200).json(menuItems);
  } catch (error) {
    console.error('Error fetching menu items:', error);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
}

/**
 * View a specific menu item (Truck Owner only - their own items)
 */
async function viewMenuItem(req, res) {
  try {
    const { itemId } = req.params;
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck' });
    }

    const menuItem = await db('FoodTruck.MenuItems')
      .where({ itemId: itemId, truckId: truckId })
      .first();

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.status(200).json(menuItem);
  } catch (error) {
    console.error('Error fetching menu item:', error);
    res.status(500).json({ error: 'Failed to fetch menu item' });
  }
}

/**
 * Edit a menu item (Truck Owner only - their own items)
 */
async function editMenuItem(req, res) {
  try {
    const { itemId } = req.params;
    const { name, price, category, description } = req.body;
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck' });
    }

    // Check if item belongs to this truck owner
    const menuItem = await db('FoodTruck.MenuItems')
      .where({ itemId: itemId, truckId: truckId })
      .first();

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found,or access denied' });
    }

    // Update the menu item
    await db('FoodTruck.MenuItems')
      .where({ itemId: itemId })
      .update({
        name: name,
        price: price,
        category: category,
        description: description
      });

    res.status(200).json({ message: 'menu item updated successfully' });
  } catch (error) {
    console.error('Error updating menu item:', error);
    res.status(500).json({ error: 'Failed to update menu item' });
  }
}

/**
 * Delete a menu item (Truck Owner only - soft delete by setting status to unavailable)
 */
async function deleteMenuItem(req, res) {
  try {
    const { itemId } = req.params;
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck' });
    }

    // Check if item belongs to this truck owner
    const menuItem = await db('FoodTruck.MenuItems')
      .where({ itemId: itemId, truckId: truckId })
      .first();

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found or access denied' });
    }

    // Soft delete by setting status to unavailable
    await db('FoodTruck.MenuItems')
      .where({ itemId: itemId })
      .update({ status: 'unavailable' });

    res.status(200).json({ message: 'menu item deleted successfully' });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    res.status(500).json({ error: 'Failed to delete menu item' });
  }
}

/**
 * View menu items for a specific truck (Customer)
 */
async function viewTruckMenu(req, res) {
  try {
    const { truckId } = req.params;

    const menuItems = await db('FoodTruck.MenuItems')
      .where({ truckId: truckId, status: 'available' })
      .orderBy('itemId', 'asc');

    res.status(200).json(menuItems);
  } catch (error) {
    console.error('Error fetching truck menu:', error);
    res.status(500).json({ error: 'Failed to fetch truck menu' });
  }
}

/**
 * Search menu items by category for a specific truck (Customer)
 */
async function searchByCategory(req, res) {
  try {
    const { truckId, category } = req.params;

    const menuItems = await db('FoodTruck.MenuItems')
      .where({
        truckId: truckId,
        category: category,
        status: 'available'
      })
      .orderBy('itemId', 'asc');

    res.status(200).json(menuItems);
  } catch (error) {
    console.error('Error searching menu items:', error);
    res.status(500).json({ error: 'Failed to search menu items' });
  }
}

module.exports = {
  createMenuItem,
  viewMyMenuItems,
  viewMenuItem,
  editMenuItem,
  deleteMenuItem,
  viewTruckMenu,
  searchByCategory
};