// controllers/cartController.js
const db = require('../connectors/db');

/**
 * Add item to cart (Customer)
 */
async function addToCart(req, res) {
  try {
    const { itemId, quantity, price } = req.body;
    const userId = req.user.userId;

    // Validation
    if (!itemId || !quantity || !price) {
      return res.status(400).json({ error: 'itemId, quantity, and price are required' });
    }

    // Get the truckId for this menu item
    const menuItem = await db('FoodTruck.MenuItems')
      .where({ itemId: itemId })
      .first();

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    // Check if cart has items from a different truck
    const cartItems = await db('FoodTruck.Carts as c')
      .join('FoodTruck.MenuItems as m', 'c.itemId', 'm.itemId')
      .where('c.userId', userId)
      .select('m.truckId')
      .first();

    if (cartItems && cartItems.truckId !== menuItem.truckId) {
      return res.status(400).json({ error: 'Cannot order from multiple trucks' });
    }

    // Add to cart
    await db('FoodTruck.Carts').insert({
      userId: userId,
      itemId: itemId,
      quantity: quantity,
      price: price
    });

    res.status(200).json({ message: 'item added to cart successfully' });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add to cart' });
  }
}

/**
 * View cart (Customer)
 */
async function viewCart(req, res) {
  try {
    const userId = req.user.userId;

    const cartItems = await db('FoodTruck.Carts as c')
      .join('FoodTruck.MenuItems as m', 'c.itemId', 'm.itemId')
      .where('c.userId', userId)
      .select(
        'c.cartId',
        'c.userId',
        'c.itemId',
        'm.name as itemName',
        'c.price',
        'c.quantity'
      )
      .orderBy('c.cartId', 'asc');

    res.status(200).json(cartItems);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
}

/**
 * Update cart item quantity (Customer)
 */
async function updateCartQuantity(req, res) {
  try {
    const { cartId } = req.params;
    const { quantity } = req.body;
    const userId = req.user.userId;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ error: 'Valid quantity required' });
    }

    // Verify cart item belongs to user
    const cartItem = await db('FoodTruck.Carts')
      .where({ cartId: cartId, userId: userId })
      .first();

    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    // Update quantity
    await db('FoodTruck.Carts')
      .where({ cartId: cartId })
      .update({ quantity: quantity });

    res.status(200).json({ message: 'cart updated successfully' });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ error: 'Failed to update cart' });
  }
}

/**
 * Remove item from cart (Customer)
 */
async function removeFromCart(req, res) {
  try {
    const { cartId } = req.params;
    const userId = req.user.userId;

    // Verify cart item belongs to user
    const cartItem = await db('FoodTruck.Carts')
      .where({ cartId: cartId, userId: userId })
      .first();

    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    // Delete from cart
    await db('FoodTruck.Carts')
      .where({ cartId: cartId })
      .del();

    res.status(200).json({ message: 'item removed from cart successfully' });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Failed to remove from cart' });
  }
}

module.exports = {
  addToCart,
  viewCart,
  updateCartQuantity,
  removeFromCart
};