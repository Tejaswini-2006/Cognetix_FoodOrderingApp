import React, { useState } from 'react';
import { Star, Clock, Plus, Minus, Flame, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatAmount } from '../utils/currency';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';

const FoodCard = ({ food, onQuickView }) => {
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  const [imgSrc, setImgSrc] = useState(food.image || FALLBACK_IMAGE);
  const quantity = getItemQuantity(food._id);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(food, 1);
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    updateQuantity(food._id, quantity + 1);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    updateQuantity(food._id, quantity - 1);
  };

  return (
    <div className="food-card card" onClick={() => onQuickView && onQuickView(food)}>
      {/* Image Container with Badges */}
      <div className="food-img-wrapper">
        <img
          src={imgSrc}
          alt={food.name}
          className="food-img"
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />

        {/* Dietary Badge */}
        <div className="food-badges-top">
          <span className={`badge ${food.dietary === 'Veg' ? 'badge-veg' : 'badge-nonveg'}`}>
            <span className="dot"></span>
            {food.dietary}
          </span>
          {food.isPopular && <span className="badge badge-primary">★ Popular</span>}
        </div>

        {/* Rating Floating Badge */}
        <div className="rating-badge">
          <Star size={13} className="star-icon" />
          <span>{food.rating ? food.rating.toFixed(1) : '4.5'}</span>
        </div>

        {/* Quick View Hover Overlay */}
        <button
          className="quick-view-overlay-btn"
          aria-label="Quick View Details"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView && onQuickView(food);
          }}
        >
          <Eye size={18} /> Quick View
        </button>
      </div>

      {/* Food Content Info */}
      <div className="food-info">
        <div className="food-meta-row">
          <span className="food-category-pill">{food.category}</span>
          <div className="prep-time-text">
            <Clock size={13} /> {food.prepTime || '20-25 min'}
          </div>
        </div>

        <h3 className="food-title" title={food.name}>
          {food.name}
        </h3>

        <p className="food-description">{food.description}</p>

        {/* Price and Cart Action */}
        <div className="food-bottom-row">
          <div className="price-container">
            <span className="price-currency">₹</span>
            <span className="price-amount">{formatAmount(food.price)}</span>
          </div>

          <div className="action-wrapper" onClick={(e) => e.stopPropagation()}>
            {quantity > 0 ? (
              <div className="qty-control-inline">
                <button
                  onClick={handleDecrement}
                  className="qty-btn minus"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-number">{quantity}</span>
                <button
                  onClick={handleIncrement}
                  className="qty-btn plus"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={handleAdd}
                className="btn btn-primary btn-sm add-cart-btn"
                disabled={!food.isAvailable}
              >
                <Plus size={16} /> Add
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
