import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import PriceSummary from '../components/PriceSummary';
import EmptyState from '../components/EmptyState';
import { Trash2, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react';
import { formatCurrency } from '../utils/currency';

const Cart = () => {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItemsCount
  } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <EmptyState
            type="cart"
            title="Your Shopping Cart is Empty"
            message="Looks like you haven't added any mouth-watering dishes to your cart yet. Explore our menu to find delicious choices!"
            actionText="Start Ordering"
            actionLink="/menu"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        {/* Cart Header */}
        <div className="cart-header-row">
          <div>
            <h1 className="cart-title">Your Shopping Cart</h1>
            <p className="cart-subtitle">
              You have <strong>{totalItemsCount}</strong> item{totalItemsCount !== 1 ? 's' : ''} in your order
            </p>
          </div>
          <button
            onClick={clearCart}
            className="clear-cart-btn"
            title="Remove all items from cart"
          >
            <Trash2 size={16} /> Clear All
          </button>
        </div>

        {/* Cart Layout: Items List & Summary */}
        <div className="cart-layout-grid">
          {/* Items List */}
          <div className="cart-items-column">
            <div className="cart-items-card card">
              {cartItems.map((item) => {
                const food = item.foodItem;
                const itemTotal = formatCurrency(food.price * item.quantity);

                return (
                  <div key={food._id} className="cart-item-row">
                    <img
                      src={food.image}
                      alt={food.name}
                      className="cart-item-img"
                    />

                    <div className="cart-item-details">
                      <div className="cart-item-title-row">
                        <h3 className="cart-item-name">{food.name}</h3>
                        <button
                          onClick={() => removeFromCart(food._id)}
                          className="cart-remove-icon-btn"
                          title="Remove item"
                          aria-label={`Remove ${food.name}`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="cart-item-meta">
                        <span className="cart-category">{food.category}</span>
                        <span className="cart-unit-price">{formatCurrency(food.price)} each</span>
                      </div>

                      {/* Quantity Controls and Subtotal */}
                      <div className="cart-item-bottom-row">
                        <div className="qty-control-inline">
                          <button
                            onClick={() => updateQuantity(food._id, item.quantity - 1)}
                            className="qty-btn minus"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-number">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(food._id, item.quantity + 1)}
                            className="qty-btn plus"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="cart-item-total-price">
                          {itemTotal}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cart-actions-bottom">
              <Link to="/menu" className="btn btn-secondary btn-sm">
                <ArrowLeft size={16} /> Add More Items
              </Link>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="cart-summary-column">
            <PriceSummary />
            <button
              onClick={() => navigate('/checkout')}
              className="btn btn-primary btn-block btn-lg mt-3 checkout-btn"
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
