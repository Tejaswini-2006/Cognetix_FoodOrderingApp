const foods = [
  // --- BURGERS ---
  {
    name: 'Classic Smash Cheeseburger',
    description: 'Double grilled smash beef patties, melted aged cheddar, crisp lettuce, vine tomatoes, caramelized onions, and house special secret sauce on a toasted brioche bun.',
    price: 11.99,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.8,
    prepTime: '15-20 min',
    dietary: 'Non-Veg',
    calories: 680,
    isPopular: true
  },
  {
    name: 'Crispy Truffle Chicken Burger',
    description: 'Golden fried buttermilk chicken breast tossed in white truffle oil, swiss cheese, garlic aioli, and pickled gherkins on sesame brioche.',
    price: 13.49,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.9,
    prepTime: '20-25 min',
    dietary: 'Non-Veg',
    calories: 720,
    isPopular: true
  },
  {
    name: 'Garden Gourmet Veggie Burger',
    description: 'Grilled plant-based quinoa & black bean patty topped with ripe avocado slices, baby spinach, roasted red peppers, and vegan chipotle mayo.',
    price: 10.99,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.6,
    prepTime: '15-20 min',
    dietary: 'Veg',
    calories: 510,
    isPopular: false
  },
  {
    name: 'Smoky BBQ Bacon Burger',
    description: 'Juicy Angus beef patty basted in Texas hickory BBQ glaze, topped with applewood smoked bacon, crispy onion rings, and smoked cheddar.',
    price: 14.29,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.7,
    prepTime: '20-25 min',
    dietary: 'Non-Veg',
    calories: 840,
    isPopular: false
  },

  // --- PIZZA ---
  {
    name: 'Rustic Margherita DOC',
    description: 'San Marzano tomato base, fresh fior di latte mozzarella, fragrant sweet basil leaves, and extra virgin olive oil on hand-stretched wood-fired dough.',
    price: 14.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.9,
    prepTime: '20-25 min',
    dietary: 'Veg',
    calories: 780,
    isPopular: true
  },
  {
    name: 'Artisan Pepperoni & Hot Honey',
    description: 'Layered cup-and-char pepperoni, whole milk mozzarella, rich marinara sauce, and drizzled with spicy chili wildflower hot honey.',
    price: 16.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.9,
    prepTime: '20-25 min',
    dietary: 'Non-Veg',
    calories: 890,
    isPopular: true
  },
  {
    name: 'Wild Forest Truffle Mushroom Pizza',
    description: 'Creamy garlic ricotta base, roasted cremini and shiitake mushrooms, fresh thyme, mozzarella, and finished with fragrant black truffle essence.',
    price: 17.49,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.7,
    prepTime: '22-28 min',
    dietary: 'Veg',
    calories: 820,
    isPopular: false
  },
  {
    name: 'Smoked BBQ Chicken Pizza',
    description: 'Charbroiled chicken breast chunks, tangy smoky barbecue sauce, red onion crescents, fresh cilantro, and a blend of smoked gouda and mozzarella.',
    price: 16.49,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.6,
    prepTime: '20-25 min',
    dietary: 'Non-Veg',
    calories: 860,
    isPopular: false
  },

  // --- INDIAN ---
  {
    name: 'Royal Butter Chicken (Murgh Makhani)',
    description: 'Tender tandoor-roasted chicken simmered in an aromatic, velvety slow-cooked tomato, cashew nut, and butter gravy garnished with fresh cream and fenugreek.',
    price: 15.99,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 5.0,
    prepTime: '25-30 min',
    dietary: 'Non-Veg',
    calories: 640,
    isPopular: true
  },
  {
    name: 'Shahi Paneer Tikka Masala',
    description: 'Charred cottage cheese cubes marinated in aromatic spices, tossed in a spiced onion-tomato masala with bell peppers, ginger juliennes, and cilantro.',
    price: 13.99,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1567184109411-b28f2703b142?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.8,
    prepTime: '20-25 min',
    dietary: 'Veg',
    calories: 520,
    isPopular: true
  },
  {
    name: 'Hyderabadi Dum Biryani',
    description: 'Fragrant aged basmati rice slow-cooked on dum with marinated chicken, saffron milk, caramelized shallots, mint, and whole royal spices. Served with cooling raita.',
    price: 16.99,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.9,
    prepTime: '25-35 min',
    dietary: 'Non-Veg',
    calories: 750,
    isPopular: true
  },
  {
    name: 'Garlic Butter Naan Basket',
    description: 'Trio of freshly clay oven-baked leavened flatbreads brushed with roasted garlic butter and sprinkled with fresh green coriander.',
    price: 4.99,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.7,
    prepTime: '10-15 min',
    dietary: 'Veg',
    calories: 320,
    isPopular: false
  },

  // --- CHINESE ---
  {
    name: 'Schezwan Crispy Chili Chicken',
    description: 'Wok-tossed battered chicken nuggets with fiery Schezwan peppers, scallions, dry red chilies, garlic, and a tangy dark soy glaze.',
    price: 13.99,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.8,
    prepTime: '20-25 min',
    dietary: 'Non-Veg',
    calories: 590,
    isPopular: true
  },
  {
    name: 'Classic Hakka Veg Chow Mein',
    description: 'Stir-fried wheat noodles with crisp julienned bell peppers, shredded cabbage, carrots, shiitake mushrooms, and garlic-infused sesame soy dressing.',
    price: 11.49,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.6,
    prepTime: '15-20 min',
    dietary: 'Veg',
    calories: 460,
    isPopular: false
  },
  {
    name: 'Steamed Crystal Dim Sum (8 Pcs)',
    description: 'Delicate translucent handmade dumplings filled with minced water chestnuts, shiitake mushrooms, and ginger. Served with homemade chili garlic dip.',
    price: 10.99,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.7,
    prepTime: '15-20 min',
    dietary: 'Veg',
    calories: 340,
    isPopular: false
  },
  {
    name: 'Yangzhou Special Fried Rice',
    description: 'Wok-charred fragrant jasmine rice with eggs, tender shrimp, sweet green peas, spring onions, and roasted sesame seeds.',
    price: 12.99,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.7,
    prepTime: '15-20 min',
    dietary: 'Non-Veg',
    calories: 540,
    isPopular: false
  },

  // --- DESSERTS ---
  {
    name: 'Molten Belgian Chocolate Lava Cake',
    description: 'Warm dark chocolate souffle cake with a flowing molten Valrhona chocolate center, served with a dusting of powdered sugar and vanilla bean gelato.',
    price: 8.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.9,
    prepTime: '15-18 min',
    dietary: 'Veg',
    calories: 480,
    isPopular: true
  },
  {
    name: 'Classic New York Cheesecake',
    description: 'Silky, dense cream cheese filling baked on a golden graham cracker crust, topped with fresh raspberry coulis and fresh mint.',
    price: 7.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.8,
    prepTime: '10 min',
    dietary: 'Veg',
    calories: 420,
    isPopular: false
  },
  {
    name: 'Warm Gulab Jamun with Rabri',
    description: 'Golden fried milk dumplings soaked in cardamom and saffron-infused sugar syrup, layered over rich slow-reduced rabri and slivered pistachios.',
    price: 6.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.9,
    prepTime: '10-15 min',
    dietary: 'Veg',
    calories: 390,
    isPopular: true
  },
  {
    name: 'Italian Tiramisu Classico',
    description: 'Savoiardi ladyfingers soaked in espresso liqueur, layered with whipped mascarpone cream and dusted with Dutch cocoa powder.',
    price: 8.49,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.7,
    prepTime: '10 min',
    dietary: 'Veg',
    calories: 410,
    isPopular: false
  },

  // --- BEVERAGES ---
  {
    name: 'Mango Alphonso Lassi',
    description: 'Chilled creamy yogurt blended with real Ratnagiri Alphonso mango pulp, crushed cardamom, and a pinch of saffron threads.',
    price: 4.99,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.9,
    prepTime: '5-8 min',
    dietary: 'Veg',
    calories: 260,
    isPopular: true
  },
  {
    name: 'Sparkling Iced Berry Lemonade',
    description: 'Freshly squeezed lemons, crushed blackberries, wild mint, agave nectar, and effervescent sparkling soda served over crushed ice.',
    price: 4.49,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.7,
    prepTime: '5 min',
    dietary: 'Veg',
    calories: 140,
    isPopular: false
  },
  {
    name: 'Artisan Cold Brew Nitro Coffee',
    description: '18-hour steeped single-origin Ethiopian coffee beans charged with nitrogen for a velvety cascade and rich chocolatey notes.',
    price: 5.29,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.8,
    prepTime: '5 min',
    dietary: 'Veg',
    calories: 15,
    isPopular: true
  },
  {
    name: 'Matcha Iced Green Tea Latte',
    description: 'Ceremonial grade Japanese Uji matcha whisked with velvety oat milk, a drop of pure vanilla, and poured over ice.',
    price: 5.49,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    rating: 4.6,
    prepTime: '5-8 min',
    dietary: 'Veg',
    calories: 180,
    isPopular: false
  }
];

const users = [
  {
    name: 'QuickBite Admin',
    email: 'admin@quickbite.com',
    password: 'Admin@123',
    phone: '+1 (555) 100-2000',
    role: 'admin'
  },
  {
    name: 'Alex Morgan',
    email: 'user@quickbite.com',
    password: 'User@123',
    phone: '+1 (555) 234-5678',
    role: 'user'
  }
];

module.exports = { foods, users };
