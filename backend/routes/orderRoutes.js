const express = require('express');
const { body } = require('express-validator');
const {
  createOrder,
  getMyOrders,
  getOrderById
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

// All order routes require authentication
router.use(protect);

// Create order / Checkout
router.post(
  '/',
  [
    body('deliveryAddress.street').trim().notEmpty().withMessage('Street address is required'),
    body('deliveryAddress.city').trim().notEmpty().withMessage('City is required'),
    body('deliveryAddress.state').trim().notEmpty().withMessage('State is required'),
    body('deliveryAddress.postalCode').trim().notEmpty().withMessage('Postal code is required'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required in the order'),
    validate
  ],
  createOrder
);

// Get current user's orders
router.get('/my-orders', getMyOrders);

// Get single order by ID (with ownership check)
router.get('/:id', getOrderById);

module.exports = router;
