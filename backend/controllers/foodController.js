const FoodItem = require('../models/FoodItem');

// @desc    Get all food items with search, category filtering & sorting
// @route   GET /api/foods
// @access  Public
const getFoods = async (req, res, next) => {
  try {
    const { search, category, sort, dietary, popular, isAvailable } = req.query;

    const query = {};

    // Availability filter (default show all available, or specify)
    if (isAvailable !== undefined) {
      query.isAvailable = isAvailable === 'true';
    } else {
      query.isAvailable = true;
    }

    // Category filter
    if (category && category !== 'All') {
      query.category = category;
    }

    // Dietary filter (Veg / Non-Veg)
    if (dietary && dietary !== 'All') {
      query.dietary = dietary;
    }

    // Popular filter
    if (popular === 'true') {
      query.isPopular = true;
    }

    // Search filter (name or description)
    if (search && search.trim() !== '') {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { name: searchRegex },
        { description: searchRegex },
        { category: searchRegex }
      ];
    }

    // Sorting
    let sortOption = { createdAt: -1 }; // default newest
    if (sort === 'price-asc') {
      sortOption = { price: 1 };
    } else if (sort === 'price-desc') {
      sortOption = { price: -1 };
    } else if (sort === 'rating') {
      sortOption = { rating: -1 };
    } else if (sort === 'name-asc') {
      sortOption = { name: 1 };
    }

    const foods = await FoodItem.find(query).sort(sortOption);

    res.status(200).json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single food item by ID
// @route   GET /api/foods/:id
// @access  Public
const getFoodById = async (req, res, next) => {
  try {
    const food = await FoodItem.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found with the requested ID.'
      });
    }

    res.status(200).json({
      success: true,
      data: food
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get categories with counts
// @route   GET /api/foods/categories
// @access  Public
const getCategories = async (req, res, next) => {
  try {
    const categories = await FoodItem.aggregate([
      { $match: { isAvailable: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    const formatted = categories.map((cat) => ({
      name: cat._id,
      count: cat.count
    }));

    res.status(200).json({
      success: true,
      data: formatted
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new food item (Admin)
// @route   POST /api/foods
// @access  Private/Admin
const createFood = async (req, res, next) => {
  try {
    const { name, description, price, category, image, rating, prepTime, dietary, calories, isPopular, isAvailable } = req.body;

    const food = await FoodItem.create({
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      category,
      image,
      rating: rating ? Number(rating) : 4.5,
      prepTime: prepTime || '20-30 min',
      dietary: dietary || 'Veg',
      calories: calories ? Number(calories) : 350,
      isPopular: Boolean(isPopular),
      isAvailable: isAvailable !== undefined ? Boolean(isAvailable) : true
    });

    res.status(201).json({
      success: true,
      message: 'Food item created successfully!',
      data: food
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a food item (Admin)
// @route   PUT /api/foods/:id
// @access  Private/Admin
const updateFood = async (req, res, next) => {
  try {
    const food = await FoodItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found to update.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food item updated successfully!',
      data: food
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a food item (Admin)
// @route   DELETE /api/foods/:id
// @access  Private/Admin
const deleteFood = async (req, res, next) => {
  try {
    const food = await FoodItem.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found to delete.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food item deleted successfully!'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFoods,
  getFoodById,
  getCategories,
  createFood,
  updateFood,
  deleteFood
};
