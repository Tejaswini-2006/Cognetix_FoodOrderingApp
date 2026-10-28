const express = require('express');
const { body } = require('express-validator');
const {
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/adminMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

// Admin-only middleware
router.use(protect, requireAdmin);

// Get all orders across system
router.get('/orders', getAllOrders);

// Update status of an order
router.patch(
  '/orders/:id/status',
  [
    body('status')
      .isIn(['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'])
      .withMessage('Valid order status is required'),
    validate
  ],
  updateOrderStatus
);

module.exports = router;
