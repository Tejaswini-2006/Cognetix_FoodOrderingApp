const Order = require('../models/Order');
const FoodItem = require('../models/FoodItem');

// Delivery fee rule: Free delivery for orders $30 and above, otherwise $4.99
const DELIVERY_FEE_THRESHOLD = 30.0;
const FLAT_DELIVERY_FEE = 4.99;

// @desc    Create new order (Checkout with server-side price validation)
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res, next) => {
  try {
    const {
      customerName,
      phone,
      deliveryAddress,
      items,
      paymentMethod
    } = req.body;

    // Validate delivery address fields
    if (!deliveryAddress || !deliveryAddress.street || !deliveryAddress.city || !deliveryAddress.state || !deliveryAddress.postalCode) {
      return res.status(400).json({
        success: false,
        message: 'Complete delivery address (street, city, state, postal code) is required.'
      });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Shopping cart is empty. Please add items before checking out.'
      });
    }

    // SERVER-SIDE PRICE AND AVAILABILITY VALIDATION
    // Never trust frontend prices or totals!
    const validatedItems = [];
    let calculatedSubtotal = 0;

    for (const item of items) {
      const foodId = item.foodItemId || item.foodItem || item._id;
      if (!foodId) {
        return res.status(400).json({
          success: false,
          message: 'Invalid item entry in order request.'
        });
      }

      const food = await FoodItem.findById(foodId);
      if (!food) {
        return res.status(404).json({
          success: false,
          message: `Food item with ID ${foodId} was not found.`
        });
      }

      if (!food.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `Sorry, "${food.name}" is currently unavailable or out of stock.`
        });
      }

      const quantity = parseInt(item.quantity, 10);
      if (isNaN(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: `Invalid quantity for "${food.name}". Must be at least 1.`
        });
      }

      // Snapshot price from database
      const unitPrice = food.price;
      calculatedSubtotal += unitPrice * quantity;

      validatedItems.push({
        foodItem: food._id,
        name: food.name,
        price: unitPrice,
        quantity,
        image: food.image
      });
    }

    // Round subtotal to 2 decimal places
    calculatedSubtotal = Math.round(calculatedSubtotal * 100) / 100;

    // Calculate delivery fee
    const deliveryFee = calculatedSubtotal >= DELIVERY_FEE_THRESHOLD ? 0 : FLAT_DELIVERY_FEE;
    const finalTotal = Math.round((calculatedSubtotal + deliveryFee) * 100) / 100;

    // Determine initial payment status
    const method = paymentMethod || 'Cash on Delivery';
    let pStatus = 'Cash on Delivery';
    if (method === 'Demo Card' || method === 'UPI') {
      pStatus = 'Completed'; // Demo payment simulated
    }

    const order = await Order.create({
      user: req.user._id,
      customerName: customerName ? customerName.trim() : req.user.name,
      phone: phone ? phone.trim() : (req.user.phone || 'N/A'),
      deliveryAddress: {
        street: deliveryAddress.street.trim(),
        city: deliveryAddress.city.trim(),
        state: deliveryAddress.state.trim(),
        postalCode: deliveryAddress.postalCode.trim(),
        instructions: deliveryAddress.instructions ? deliveryAddress.instructions.trim() : ''
      },
      items: validatedItems,
      subtotal: calculatedSubtotal,
      deliveryFee,
      total: finalTotal,
      paymentMethod: method,
      paymentStatus: pStatus,
      orderStatus: 'Placed',
      statusTimeline: [
        {
          status: 'Placed',
          timestamp: new Date(),
          note: `Order placed successfully with ${method}.`
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully!',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/my-orders
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order details by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email phone');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found with the requested ID.'
      });
    }

    // Ownership check: user can only view their own order unless admin
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You are not authorized to view this order.'
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status (Admin)
// @route   PATCH /api/admin/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const validStatuses = ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid order status. Allowed: ${validStatuses.join(', ')}`
      });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.'
      });
    }

    order.orderStatus = status;
    order.statusTimeline.push({
      status,
      timestamp: new Date(),
      note: note || `Status updated to ${status}`
    });

    if (status === 'Delivered' && order.paymentMethod === 'Cash on Delivery') {
      order.paymentStatus = 'Completed';
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: `Order status successfully updated to ${status}`,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders across system (Admin)
// @route   GET /api/admin/orders
// @access  Private/Admin
const getAllOrders = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status && status !== 'All') {
      filter.orderStatus = status;
    }

    const orders = await Order.find(filter)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders
};
