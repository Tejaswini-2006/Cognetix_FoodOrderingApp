const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Food item name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be a positive number']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Burgers', 'Pizza', 'Indian', 'Chinese', 'Desserts', 'Beverages', 'Salads', 'Snacks'],
        message: '{VALUE} is not a supported category'
      },
      index: true
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true
    },
    isAvailable: {
      type: Boolean,
      default: true,
      index: true
    },
    rating: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    prepTime: {
      type: String,
      default: '20-30 min',
      trim: true
    },
    dietary: {
      type: String,
      enum: ['Veg', 'Non-Veg'],
      default: 'Veg'
    },
    calories: {
      type: Number,
      default: 350
    },
    isPopular: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Text search index on name and description
foodItemSchema.index({ name: 'text', description: 'text' });

const FoodItem = mongoose.model('FoodItem', foodItemSchema);
module.exports = FoodItem;
