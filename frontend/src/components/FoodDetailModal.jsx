import React, { useState, useEffect } from 'react';
import { X, Star, Clock, Flame, Plus, Minus, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';

const FoodDetailModal = ({ food, onClose }) => {
  const { addToCart, getItemQuantity, updateQuantity } = useCart();
  const currentQty = getItemQuantity(food?._id);
  const [modalQty, setModalQty] = useState(currentQty > 0 ? currentQty : 1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!food) return null;

  const handleAddToCart = () => {
    if (currentQty > 0) {
      updateQuantity(food._id, modalQty);
    } else {
      addToCart(food, modalQty);
    }
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 600);
  };

  const itemTotal = formatCurrency(food.price * modalQty);

  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div className="modal-dialog card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className="modal-grid">
          {/* Modal Image */}
          <div className="modal-image-col">
            <img src={food.image} alt={food.name} className="modal-food-img" />
            <div className="modal-image-badges">
              <span className={`badge ${food.dietary === 'Veg' ? 'badge-veg' : 'badge-nonveg'}`}>
                {food.dietary}
              </span>
              <div className="rating-badge modal-rating">
                <Star size={14} className="star-icon" />
                <span>{food.rating ? food.rating.toFixed(1) : '4.5'}</span>
              </div>
            </div>
          </div>

          {/* Modal Body */}
          <div className="modal-body-col">
            <div className="modal-category-tag">{food.category}</div>
            <h2 className="modal-title">{food.name}</h2>

            <div className="modal-meta-pills">
              <div className="meta-pill">
                <Clock size={15} /> {food.prepTime || '20-25 min'}
              </div>
              <div className="meta-pill">
                <Flame size={15} /> {food.calories || 450} kcal
              </div>
            </div>

            <p className="modal-desc">{food.description}</p>

            <div className="modal-divider"></div>

            {/* Price & Quantity Adjuster */}
            <div className="modal-action-row">
              <div className="modal-price-col">
                <span className="price-label">Price</span>
                <span className="modal-price">{formatCurrency(food.price)}</span>
              </div>

              <div className="modal-qty-stepper">
                <button
                  className="qty-btn"
                  onClick={() => setModalQty(Math.max(1, modalQty - 1))}
                  disabled={modalQty <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="qty-number-large">{modalQty}</span>
                <button
                  className="qty-btn"
                  onClick={() => setModalQty(modalQty + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              className={`btn btn-primary btn-block btn-lg modal-add-btn ${
                addedAnimation ? 'btn-success-animate' : ''
              }`}
              onClick={handleAddToCart}
              disabled={!food.isAvailable}
            >
              {addedAnimation ? (
                <>
                  <Check size={20} /> Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingBag size={20} /> Add to Cart • {itemTotal}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetailModal;
