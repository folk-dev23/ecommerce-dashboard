const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getOverview,
  getRevenue,
  getCategories,
  getDailyOrders,
  getTopProducts,
  getRecentOrders,
} = require('../controllers/dashboardController');

router.get('/overview', protect, getOverview);
router.get('/revenue', protect, getRevenue);
router.get('/categories', protect, getCategories);
router.get('/orders-daily', protect, getDailyOrders);
router.get('/top-products', protect, getTopProducts);
router.get('/recent-orders', protect, getRecentOrders);

module.exports = router;