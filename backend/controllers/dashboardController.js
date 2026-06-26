import Order from '../models/Order.js';
import User from '../models/User.js';
import Restaurant from '../models/Restaurant.js';
import MenuItem from '../models/MenuItem.js';

// @desc    Get dashboard statistics (Admin only)
// @route   GET /api/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    // 1. Counts
    const usersCount = await User.countDocuments({ role: 'user' });
    const restaurantsCount = await Restaurant.countDocuments({});
    const menuItemsCount = await MenuItem.countDocuments({});
    const ordersCount = await Order.countDocuments({});

    // 2. Revenue calculation (Delivered orders)
    const revenueStats = await Order.aggregate([
      { $match: { status: 'Delivered' } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } },
    ]);
    const totalRevenue = revenueStats.length > 0 ? revenueStats[0].totalRevenue : 0;

    // 3. Status breakdown
    const statusBreakdown = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // 4. Recent orders (Last 5)
    const recentOrders = await Order.find({})
      .populate('user', 'name')
      .populate('restaurant', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        counts: {
          users: usersCount,
          restaurants: restaurantsCount,
          menuItems: menuItemsCount,
          orders: ordersCount,
        },
        totalRevenue,
        statusBreakdown,
        recentOrders,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
