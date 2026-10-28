import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const DELIVERY_THRESHOLD = 30.0;
export const FLAT_DELIVERY_FEE = 4.99;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('quickbite_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Sync to localStorage whenever cart changes
  useEffect(() => {
    try {
      localStorage.setItem('quickbite_cart', JSON.stringify(cartItems));
    } catch (err) {
      console.error('Failed to persist cart:', err);
    }
  }, [cartItems]);

  // Add item to cart
  const addToCart = (foodItem, quantity = 1) => {
    if (!foodItem || !foodItem._id) return;
    const qty = Math.max(1, parseInt(quantity, 10) || 1);

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.foodItem._id === foodItem._id
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qty
        };
        return updated;
      } else {
        return [...prevItems, { foodItem, quantity: qty }];
      }
    });
  };

  // Update quantity of an item
  const updateQuantity = (foodId, newQuantity) => {
    const qty = parseInt(newQuantity, 10);
    if (isNaN(qty) || qty <= 0) {
      removeFromCart(foodId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.foodItem._id === foodId ? { ...item, quantity: qty } : item
      )
    );
  };

  // Remove item from cart
  const removeFromCart = (foodId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.foodItem._id !== foodId)
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('quickbite_cart');
  };

  // Get current quantity of a specific food item
  const getItemQuantity = (foodId) => {
    const found = cartItems.find((item) => item.foodItem._id === foodId);
    return found ? found.quantity : 0;
  };

  // Computed calculations
  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = Math.round(
    cartItems.reduce(
      (sum, item) => sum + (item.foodItem.price || 0) * item.quantity,
      0
    ) * 100
  ) / 100;

  const deliveryFee = subtotal > 0 && subtotal >= DELIVERY_THRESHOLD ? 0 : (subtotal > 0 ? FLAT_DELIVERY_FEE : 0);
  const freeDeliveryRemaining = Math.max(0, Math.round((DELIVERY_THRESHOLD - subtotal) * 100) / 100);
  const finalTotal = Math.round((subtotal + deliveryFee) * 100) / 100;

  const value = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getItemQuantity,
    totalItemsCount,
    subtotal,
    deliveryFee,
    freeDeliveryRemaining,
    finalTotal,
    deliveryThreshold: DELIVERY_THRESHOLD
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
