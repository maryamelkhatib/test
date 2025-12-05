// controllers/orderController.js
const db = require('../connectors/db');

/**
 * Place an order (Customer)
 */
async function placeOrder(req, res) {
  try {
    const { scheduledPickupTime } = req.body;
    const userId = req.user.userId;

    if (!scheduledPickupTime) {
      return res.status(400).json({ error: 'Scheduled pickup time is required' });
    }

    // Get all cart items for this user
    const cartItems = await db('FoodTruck.Carts as c')
      .join('FoodTruck.MenuItems as m', 'c.itemId', 'm.itemId')
      .where('c.userId', userId)
      .select('c.*', 'm.truckId');

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Check if all items are from the same truck
    const truckIds = [...new Set(cartItems.map(item => item.truckId))];
    if (truckIds.length > 1) {
      return res.status(400).json({ error: 'Cannot order from multiple trucks at once' });
    }

    const truckId = truckIds[0];

    // Calculate total price
    const totalPrice = cartItems.reduce((sum, item) => {
      return sum + (parseFloat(item.price) * item.quantity);
    }, 0);

    // Calculate estimated earliest pickup (30 minutes before scheduled time)
    const estimatedEarliestPickup = new Date(scheduledPickupTime);
    estimatedEarliestPickup.setMinutes(estimatedEarliestPickup.getMinutes() - 30);

    // Start transaction
    await db.transaction(async (trx) => {
      // Insert order
      const [order] = await trx('FoodTruck.Orders')
        .insert({
          userId: userId,
          truckId: truckId,
          orderStatus: 'pending',
          totalPrice: totalPrice,
          scheduledPickupTime: scheduledPickupTime,
          estimatedEarliestPickup: estimatedEarliestPickup
        })
        .returning('orderId');

      const orderId = order.orderId;

      // Insert order items
      const orderItems = cartItems.map(item => ({
        orderId: orderId,
        itemId: item.itemId,
        quantity: item.quantity,
        price: item.price
      }));

      await trx('FoodTruck.OrderItems').insert(orderItems);

      // Clear cart
      await trx('FoodTruck.Carts')
        .where({ userId: userId })
        .del();
    });

    res.status(200).json({ message: 'order placed successfully' });
  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ error: 'Failed to place order' });
  }
}

/**
 * View my orders (Customer)
 */
async function viewMyOrders(req, res) {
  try {
    const userId = req.user.userId;

    const orders = await db('FoodTruck.Orders as o')
      .join('FoodTruck.Trucks as t', 'o.truckId', 't.truckId')
      .where('o.userId', userId)
      .select(
        'o.orderId',
        'o.userId',
        'o.truckId',
        't.truckName',
        'o.orderStatus',
        'o.totalPrice',
        'o.scheduledPickupTime',
        'o.estimatedEarliestPickup',
        'o.createdAt'
      )
      .orderBy('o.orderId', 'desc');

    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
}

/**
 * View order details (Customer)
 */
async function viewOrderDetails(req, res) {
  try {
    const { orderId } = req.params;
    const userId = req.user.userId;

    // Get order info
    const order = await db('FoodTruck.Orders as o')
      .join('FoodTruck.Trucks as t', 'o.truckId', 't.truckId')
      .where({ 'o.orderId': orderId, 'o.userId': userId })
      .select(
        'o.orderId',
        't.truckName',
        'o.orderStatus',
        'o.totalPrice',
        'o.scheduledPickupTime',
        'o.estimatedEarliestPickup',
        'o.createdAt'
      )
      .first();

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Get order items
    const items = await db('FoodTruck.OrderItems as oi')
      .join('FoodTruck.MenuItems as m', 'oi.itemId', 'm.itemId')
      .where('oi.orderId', orderId)
      .select(
        'm.name as itemName',
        'oi.quantity',
        'oi.price'
      );

    res.status(200).json({
      ...order,
      items: items
    });
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.status(500).json({ error: 'Failed to fetch order details' });
  }
}

/**
 * View orders for my truck (Truck Owner)
 */
async function viewTruckOrders(req, res) {
  try {
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck' });
    }

    const orders = await db('FoodTruck.Orders as o')
      .join('FoodTruck.Users as u', 'o.userId', 'u.userId')
      .where('o.truckId', truckId)
      .select(
        'o.orderId',
        'o.userId',
        'u.name as customerName',
        'o.orderStatus',
        'o.totalPrice',
        'o.scheduledPickupTime',
        'o.estimatedEarliestPickup',
        'o.createdAt'
      )
      .orderBy('o.orderId', 'desc');

    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching truck orders:', error);
    res.status(500).json({ error: 'Failed to fetch truck orders' });
  }
}

/**
 * View order details (Truck Owner)
 */
async function viewTruckOrderDetails(req, res) {
  try {
    const { orderId } = req.params;
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck' });
    }

    // Get order info
    const order = await db('FoodTruck.Orders as o')
      .join('FoodTruck.Trucks as t', 'o.truckId', 't.truckId')
      .where({ 'o.orderId': orderId, 'o.truckId': truckId })
      .select(
        'o.orderId',
        't.truckName',
        'o.orderStatus',
        'o.totalPrice',
        'o.scheduledPickupTime',
        'o.estimatedEarliestPickup',
        'o.createdAt'
      )
      .first();

    if (!order) {
      return res.status(404).json({ error: 'Order not found, or access denied' });
    }

    // Get order items
    const items = await db('FoodTruck.OrderItems as oi')
      .join('FoodTruck.MenuItems as m', 'oi.itemId', 'm.itemId')
      .where('oi.orderId', orderId)
      .select(
        'm.name as itemName',
        'oi.quantity',
        'oi.price'
      );

    res.status(200).json({
      ...order,
      items: items
    });
  } catch (error) {
    console.error('Error fetching order details:', error);
    res.status(500).json({ error: 'Failed to fetch order details' });
  }
}

/**
 * Update order status (Truck Owner)
 */
async function updateOrderStatus(req, res) {
  try {
    const { orderId } = req.params;
    const { orderStatus, estimatedEarliestPickup } = req.body;
    const truckId = req.user.truckId;

    if (!truckId) {
      return res.status(400).json({ error: 'You must have a truck' });
    }

    // Validate order status
    const validStatuses = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];
    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({ error: 'Invalid order status' });
    }

    // Verify order belongs to this truck
    const order = await db('FoodTruck.Orders')
      .where({ orderId: orderId, truckId: truckId })
      .first();

    if (!order) {
      return res.status(404).json({ error: 'Order not found or access denied' });
    }

    // Prepare update object
    const updateData = { orderStatus: orderStatus };
    if (estimatedEarliestPickup) {
      updateData.estimatedEarliestPickup = estimatedEarliestPickup;
    }

    // Update order
    await db('FoodTruck.Orders')
      .where({ orderId: orderId })
      .update(updateData);

    res.status(200).json({ message: 'order status updated successfully' });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
}

module.exports = {
  placeOrder,
  viewMyOrders,
  viewOrderDetails,
  viewTruckOrders,
  viewTruckOrderDetails,
  updateOrderStatus
};