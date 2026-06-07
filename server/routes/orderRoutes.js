import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Define allowed status transitions for admin updates
const validTransitions = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['processing', 'cancelled'],
  processing: ['shipped'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: []
};

// =========================================================================
// USER ROUTES (Require authMiddleware / protect)
// =========================================================================

/**
 * @route   POST /api/orders
 * @desc    Create a new order from the user's cart
 * @access  Private
 */
router.post('/', protect, async (req, res, next) => {
  try {
    const { items, shippingAddress, paymentMethod, pricing, notes } = req.body;

    // 1. Validate items array is not empty
    if (!items || !Array.isArray(items) || items.length === 0) {
      res.status(400);
      throw new Error('Order items cannot be empty');
    }

    // 2. Validate shipping address fields
    if (!shippingAddress) {
      res.status(400);
      throw new Error('Shipping address is required');
    }
    const requiredAddressFields = ['fullName', 'phone', 'addressLine1', 'city', 'state', 'zipCode', 'country'];
    for (const field of requiredAddressFields) {
      if (!shippingAddress[field] || shippingAddress[field].trim() === '') {
        res.status(400);
        throw new Error(`Shipping address field '${field}' is required`);
      }
    }

    // 3. Verify product exists and has enough stock
    for (const item of items) {
      if (!item.product) {
        res.status(400);
        throw new Error('Each order item must reference a product ID');
      }
      const product = await Product.findById(item.product);
      if (!product) {
        res.status(404);
        throw new Error(`Product not found: ${item.name || 'Unknown item'}`);
      }
      if (!product.isActive) {
        res.status(400);
        throw new Error(`Product is no longer active: ${product.name}`);
      }
      if (product.stock < item.quantity) {
        res.status(400);
        throw new Error(`Insufficient stock for product "${product.name}". Available: ${product.stock}, Requested: ${item.quantity}`);
      }
    }

    // 4. Reduce stock for each product
    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      product.stock -= item.quantity;
      product.orders = (product.orders || 0) + item.quantity;
      await product.save();

      // Create snapshot for Order record
      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images && product.images[0] ? product.images[0] : item.image,
        price: product.price,
        originalPrice: product.originalPrice,
        quantity: item.quantity,
        category: product.category
      });
    }

    // 5. Create order with status 'pending'
    const newOrder = new Order({
      user: req.user.id,
      items: orderItems,
      shippingAddress,
      paymentMethod: paymentMethod || 'cod',
      paymentStatus: 'pending',
      orderStatus: 'pending',
      statusHistory: [
        {
          status: 'pending',
          note: 'Order placed successfully'
        }
      ],
      pricing: {
        subtotal: pricing.subtotal,
        shipping: pricing.shipping || 0,
        tax: pricing.tax || 0,
        discount: pricing.discount || 0,
        couponCode: pricing.couponCode || '',
        total: pricing.total
      },
      notes: notes || ''
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      success: true,
      order: savedOrder
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/orders/my-orders
 * @desc    Get all orders for the logged-in user
 * @access  Private
 */
router.get('/my-orders', protect, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const query = { user: req.user.id };
    if (req.query.status) {
      query.orderStatus = req.query.status;
    }

    const count = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('items.product', 'name images');

    const totalPages = Math.ceil(count / limit);

    res.json({
      success: true,
      count,
      orders,
      pagination: {
        page,
        limit,
        totalPages
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/orders/my-orders/:id
 * @desc    Get single order by ID for logged-in user
 * @access  Private
 */
router.get('/my-orders/:id', protect, async (req, res, next) => {
  try {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.params.id);
    const query = isObjectId ? { _id: req.params.id } : { orderNumber: req.params.id };

    const order = await Order.findOne(query)
      .populate('items.product')
      .populate('user', 'name email');

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    // Verify ownership
    if (order.user._id.toString() !== req.user.id) {
      res.status(403);
      throw new Error('Not authorized to view this order');
    }

    res.json({
      success: true,
      order
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/orders/my-orders/:id/cancel
 * @desc    Cancel an order (only if status is pending or confirmed)
 * @access  Private
 */
router.put('/my-orders/:id/cancel', protect, async (req, res, next) => {
  try {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.params.id);
    const query = isObjectId ? { _id: req.params.id } : { orderNumber: req.params.id };

    const order = await Order.findOne(query);

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    // Verify ownership
    if (order.user.toString() !== req.user.id) {
      res.status(403);
      throw new Error('Not authorized to cancel this order');
    }

    // Verify cancellation is allowed
    if (order.orderStatus === 'shipped' || order.orderStatus === 'delivered') {
      res.status(400);
      throw new Error('Order cannot be cancelled at this stage');
    }

    if (order.orderStatus === 'cancelled') {
      res.status(400);
      throw new Error('Order is already cancelled');
    }

    // Restore stock
    for (const item of order.items) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock += item.quantity;
        product.orders = Math.max(0, (product.orders || 0) - item.quantity);
        await product.save();
      }
    }

    // Update status
    order.orderStatus = 'cancelled';
    order.statusHistory.push({
      status: 'cancelled',
      note: 'Cancelled by customer'
    });

    await order.save();

    res.json({
      success: true,
      message: 'Order cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
});

// =========================================================================
// ADMIN ROUTES (Require authMiddleware + adminMiddleware / protect + admin)
// =========================================================================

/**
 * @route   GET /api/orders
 * @desc    Get all orders with full details
 * @access  Private/Admin
 */
router.get('/', protect, admin, async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const query = {};
    if (req.query.status) {
      query.orderStatus = req.query.status;
    }
    if (req.query.search) {
      query.orderNumber = { $regex: req.query.search, $options: 'i' };
    }
    if (req.query.userId) {
      query.user = req.query.userId;
    }

    const count = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('user', 'name email')
      .populate('items.product', 'name');

    const totalPages = Math.ceil(count / limit);

    res.json({
      success: true,
      count,
      orders,
      pagination: {
        page,
        limit,
        totalPages
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/orders/stats
 * @desc    Get order statistics for admin dashboard
 * @access  Private/Admin
 */
router.get('/stats', protect, admin, async (req, res, next) => {
  try {
    const totalOrders = await Order.countDocuments({});
    const pendingOrders = await Order.countDocuments({ orderStatus: 'pending' });
    const confirmedOrders = await Order.countDocuments({ orderStatus: 'confirmed' });
    const processingOrders = await Order.countDocuments({ orderStatus: 'processing' });
    const shippedOrders = await Order.countDocuments({ orderStatus: 'shipped' });
    const deliveredOrders = await Order.countDocuments({ orderStatus: 'delivered' });
    const cancelledOrders = await Order.countDocuments({ orderStatus: 'cancelled' });

    // Sum total of all delivered orders
    const totalRevenueData = await Order.aggregate([
      { $match: { orderStatus: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$pricing.total' } } }
    ]);
    const totalRevenue = totalRevenueData[0]?.total || 0;

    // Today's metrics (local timezone starting at 00:00:00)
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayOrders = await Order.countDocuments({ createdAt: { $gte: todayStart } });

    const todayRevenueData = await Order.aggregate([
      {
        $match: {
          orderStatus: 'delivered',
          createdAt: { $gte: todayStart }
        }
      },
      { $group: { _id: null, total: { $sum: '$pricing.total' } } }
    ]);
    const todayRevenue = todayRevenueData[0]?.total || 0;

    res.json({
      success: true,
      stats: {
        totalOrders,
        totalRevenue,
        pendingOrders,
        confirmedOrders,
        processingOrders,
        shippedOrders,
        deliveredOrders,
        cancelledOrders,
        todayOrders,
        todayRevenue
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   GET /api/orders/:id
 * @desc    Get single order by ID for admin
 * @access  Private/Admin
 */
router.get('/:id', protect, admin, async (req, res, next) => {
  try {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.params.id);
    const query = isObjectId ? { _id: req.params.id } : { orderNumber: req.params.id };

    const order = await Order.findOne(query)
      .populate('user', 'name email role')
      .populate('items.product');

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    res.json({
      success: true,
      order
    });
  } catch (error) {
    next(error);
  }
});

/**
 * @route   PUT /api/orders/:id/status
 * @desc    Update order status (admin only)
 * @access  Private/Admin
 */
router.put('/:id/status', protect, admin, async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.params.id);
    const query = isObjectId ? { _id: req.params.id } : { orderNumber: req.params.id };

    const order = await Order.findOne(query);

    if (!order) {
      res.status(404);
      throw new Error('Order not found');
    }

    const currentStatus = order.orderStatus;
    const allowedNext = validTransitions[currentStatus] || [];

    // Verify transition
    if (!allowedNext.includes(status)) {
      res.status(400);
      throw new Error(
        `Invalid status transition from '${currentStatus}' to '${status}'. Allowed transitions: ${
          allowedNext.length > 0 ? allowedNext.join(', ') : 'None'
        }`
      );
    }

    // If cancelling, restore product stock
    if (status === 'cancelled') {
      for (const item of order.items) {
        const product = await Product.findById(item.product);
        if (product) {
          product.stock += item.quantity;
          product.orders = Math.max(0, (product.orders || 0) - item.quantity);
          await product.save();
        }
      }
    }

    // Update status
    order.orderStatus = status;
    order.statusHistory.push({
      status,
      note: note || '',
      timestamp: Date.now()
    });

    // If status is delivered, update paymentStatus to paid (for cod)
    if (status === 'delivered') {
      if (order.paymentMethod === 'cod') {
        order.paymentStatus = 'paid';
      }
    }

    const updatedOrder = await order.save();

    res.json({
      success: true,
      order: updatedOrder
    });
  } catch (error) {
    next(error);
  }
});

export default router;
