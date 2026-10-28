const express = require('express');
const { body } = require('express-validator');
const {
  getFoods,
  getFoodById,
  getCategories,
  createFood,
  updateFood,
  deleteFood
} = require('../controllers/foodController');
const { protect } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/adminMiddleware');
const { validate } = require('../middleware/validationMiddleware');

const router = express.Router();

// Public routes
router.get('/', getFoods);
router.get('/categories', getCategories);
router.get('/:id', getFoodById);

// Admin-protected routes
router.post(
  '/',
  protect,
  requireAdmin,
  [
    body('name').trim().notEmpty().withMessage('Food name is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Valid positive price is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('image').trim().notEmpty().withMessage('Image URL is required'),
    validate
  ],
  createFood
);

router.put('/:id', protect, requireAdmin, updateFood);
router.delete('/:id', protect, requireAdmin, deleteFood);

module.exports = router;
