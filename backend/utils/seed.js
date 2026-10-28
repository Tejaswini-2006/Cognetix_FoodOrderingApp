const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const FoodItem = require('../models/FoodItem');
const Order = require('../models/Order');
const { foods, users } = require('./seedData');

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quickbite_db';
    console.log(`Connecting to MongoDB at: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected successfully.');

    // Clear existing collections
    console.log('Clearing old collections...');
    await FoodItem.deleteMany({});
    await User.deleteMany({});
    await Order.deleteMany({});

    // Seed Food Items
    console.log(`Seeding ${foods.length} food items...`);
    const createdFoods = await FoodItem.insertMany(foods);
    console.log(`Successfully seeded ${createdFoods.length} food items.`);

    // Seed Users (use User.create so pre-save password hash fires!)
    console.log(`Seeding ${users.length} default users...`);
    for (const u of users) {
      await User.create(u);
    }
    console.log('Successfully seeded default users:');
    console.log('  - Admin: admin@quickbite.com / Admin@123');
    console.log('  - User:  user@quickbite.com / User@123');

    console.log('\n--- Database Seeding Completed Successfully! ---');
    process.exit(0);
  } catch (error) {
    console.error('Error during database seeding:', error);
    process.exit(1);
  }
};

seedDatabase();
