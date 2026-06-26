import Order from '../models/Order.js';

// @desc    Place a new order
// @route   POST /api/orders
// @access  Private
export const placeOrder = async (req, res) => {
  try {
    const { restaurant, items, totalAmount, deliveryAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No order items provided' });
    }

    const order = new Order({
      user: req.user._id,
      restaurant,
      items,
      totalAmount,
      deliveryAddress,
      paymentMethod: paymentMethod || 'Cash on Delivery',
      paymentStatus: paymentMethod === 'Card' || paymentMethod === 'UPI' ? 'Paid' : 'Pending',
    });

    const createdOrder = await order.save();
    
    // Retrieve details with populated menu items and restaurant
    const populatedOrder = await Order.findById(createdOrder._id)
      .populate('items.menuItem', 'name price image')
      .populate('restaurant', 'name address');

    res.status(201).json({ success: true, data: populatedOrder });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.menuItem', 'name price image')
      .populate('restaurant', 'name image cuisine')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get order by ID (for tracking)
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('items.menuItem', 'name price image')
      .populate('restaurant', 'name address phone image');

    if (order) {
      // Check if logged user is the one who ordered or is an admin
      if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Not authorized to view this order' });
      }
      res.json({ success: true, data: order });
    } else {
      res.status(404).json({ success: false, message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .populate('restaurant', 'name')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = status || order.status;
      if (paymentStatus) {
        order.paymentStatus = paymentStatus;
      }
      
      // If order is delivered, set payment status to Paid for COD
      if (status === 'Delivered' && order.paymentMethod === 'Cash on Delivery') {
        order.paymentStatus = 'Paid';
      }

      const updatedOrder = await order.save();
      
      const populatedOrder = await Order.findById(updatedOrder._id)
        .populate('user', 'name email phone')
        .populate('items.menuItem', 'name price image')
        .populate('restaurant', 'name address phone');

      res.json({ success: true, data: populatedOrder });
    } else {
      res.status(404).json({ success: false, message: 'Order not found' });
    }
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
