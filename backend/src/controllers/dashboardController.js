const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

// Overview Cards
const getOverview = async (req, res) => {
  try {
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);

    const totalOrders = await Order.countDocuments();
    const totalCustomers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();

    res.json({
      revenue: totalRevenue[0]?.total || 0,
      orders: totalOrders,
      customers: totalCustomers,
      products: totalProducts,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// รายได้รายเดือน
const getRevenue = async (req, res) => {
  try {
    const data = await Order.aggregate([
      { $match: { status: 'completed' } },
      {
        $group: {
          _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } },
          revenue: { $sum: '$total' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// หมวดหมู่สินค้า
const getCategories = async (req, res) => {
  try {
    const data = await Order.aggregate([
      {
        $lookup: {
          from: 'products',
          localField: 'product',
          foreignField: '_id',
          as: 'productInfo',
        },
      },
      { $unwind: '$productInfo' },
      {
        $group: {
          _id: '$productInfo.category',
          value: { $sum: '$total' },
        },
      },
      { $project: { name: '$_id', value: 1, _id: 0 } },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ออเดอร์รายวัน
const getDailyOrders = async (req, res) => {
  try {
    const data = await Order.aggregate([
      {
        $group: {
          _id: {
            day: { $dayOfMonth: '$createdAt' },
            month: { $month: '$createdAt' },
            year: { $year: '$createdAt' },
          },
          orders: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } },
      { $limit: 30 },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Top 5 สินค้าขายดี
const getTopProducts = async (req, res) => {
  try {
    const data = await Order.aggregate([
      {
        $group: {
          _id: '$product',
          totalSold: { $sum: '$quantity' },
          totalRevenue: { $sum: '$total' },
        },
      },
      { $sort: { totalSold: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'productInfo',
        },
      },
      { $unwind: '$productInfo' },
      {
        $project: {
          name: '$productInfo.name',
          category: '$productInfo.category',
          totalSold: 1,
          totalRevenue: 1,
        },
      },
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ออเดอร์ล่าสุด
const getRecentOrders = async (req, res) => {
  try {
    const data = await Order.find()
      .populate('product', 'name category price')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getOverview,
  getRevenue,
  getCategories,
  getDailyOrders,
  getTopProducts,
  getRecentOrders,
};