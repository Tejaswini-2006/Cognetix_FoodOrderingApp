import React, { useState } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import PriceSummary from '../components/PriceSummary';
import { formatCurrency } from '../utils/currency';
import {
  MapPin,
  User,
  Phone,
  FileText,
  CreditCard,
  Banknote,
  ShieldCheck,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

const Checkout = () => {
  const { user, isAuthenticated } = useAuth();
  const { cartItems, clearCart, subtotal, deliveryFee, finalTotal } = useCart();
  const navigate = useNavigate();

  // Redirect to login if unauthenticated
  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=/checkout" replace />;
  }

  // Redirect to cart if cart is empty
  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  // Form State
  const [formData, setFormData] = useState({
    customerName: user?.name || '',
    phone: user?.phone || '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    instructions: '',
    paymentMethod: 'Cash on Delivery'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.customerName.trim()) {
      setError('Please provide your name.');
      return;
    }
    if (!formData.phone.trim()) {
      setError('Please provide your phone number for delivery contact.');
      return;
    }
    if (!formData.street.trim() || !formData.city.trim() || !formData.state.trim() || !formData.postalCode.trim()) {
      setError('Please fill in complete delivery address details.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        customerName: formData.customerName.trim(),
        phone: formData.phone.trim(),
        deliveryAddress: {
          street: formData.street.trim(),
          city: formData.city.trim(),
          state: formData.state.trim(),
          postalCode: formData.postalCode.trim(),
          instructions: formData.instructions.trim()
        },
        items: cartItems.map((item) => ({
          foodItemId: item.foodItem._id,
          quantity: item.quantity
        })),
        paymentMethod: formData.paymentMethod
      };

      const response = await api.post('/orders', payload);

      if (response.data.success) {
        // Clear cart ONLY after successful backend order creation!
        clearCart();
        navigate(`/order-confirmation/${response.data.data._id}`);
      }
    } catch (err) {
      console.error('Order creation error:', err);
      const msg = err.response?.data?.message || 'Failed to place order. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <h1 className="checkout-title">Checkout & Delivery</h1>
          <p className="checkout-subtitle">
            Provide your delivery details to complete your order.
          </p>
        </div>

        {error && (
          <div className="alert-error card animate-fade-in">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="checkout-layout-grid">
          {/* Main Delivery & Payment Details */}
          <div className="checkout-form-column">
            {/* Customer Details Section */}
            <div className="checkout-card card">
              <div className="card-header-icon">
                <User size={20} className="icon-orange" />
                <h2 className="card-section-title">1. Contact Information</h2>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. John Doe"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. +1 (555) 000-0000"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Delivery Address Section */}
            <div className="checkout-card card">
              <div className="card-header-icon">
                <MapPin size={20} className="icon-orange" />
                <h2 className="card-section-title">2. Delivery Address</h2>
              </div>

              <div className="form-group">
                <label className="form-label">Street Address & Apartment / Suite *</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. 742 Evergreen Terrace, Apt 3B"
                  required
                />
              </div>

              <div className="form-row-3">
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. Springfield"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">State / Province *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. OR"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Postal / Zip Code *</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g. 97477"
                    required
                  />
                </div>
              </div>

              <div className="form-group mb-0">
                <label className="form-label">Delivery Notes / Landmark (Optional)</label>
                <textarea
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  className="form-textarea"
                  rows="2"
                  placeholder="e.g. Gate code #1234, leave with reception or ring bell"
                ></textarea>
              </div>
            </div>

            {/* Payment Method Section */}
            <div className="checkout-card card">
              <div className="card-header-icon">
                <CreditCard size={20} className="icon-orange" />
                <h2 className="card-section-title">3. Payment Option</h2>
              </div>

              <div className="payment-options-grid">
                <label className={`payment-option-label ${formData.paymentMethod === 'Cash on Delivery' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={formData.paymentMethod === 'Cash on Delivery'}
                    onChange={handleChange}
                  />
                  <div className="payment-option-content">
                    <Banknote size={22} className="payment-icon" />
                    <div>
                      <div className="option-title">Cash on Delivery (COD)</div>
                      <div className="option-desc">Pay cash or scan QR when your food arrives</div>
                    </div>
                  </div>
                </label>

                <label className={`payment-option-label ${formData.paymentMethod === 'Demo Card' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Demo Card"
                    checked={formData.paymentMethod === 'Demo Card'}
                    onChange={handleChange}
                  />
                  <div className="payment-option-content">
                    <CreditCard size={22} className="payment-icon" />
                    <div>
                      <div className="option-title">Demo Card / Instant Simulation</div>
                      <div className="option-desc">Simulated sandbox payment (no real charges)</div>
                    </div>
                  </div>
                </label>
              </div>

              <div className="payment-disclaimer">
                <ShieldCheck size={16} />
                <span>QuickBite Demo Sandbox: No real credit card or bank details are collected.</span>
              </div>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <div className="checkout-sidebar-column">
            {/* Order Items Preview */}
            <div className="checkout-summary-card card">
              <h3 className="sidebar-section-title">Review Order Items ({cartItems.length})</h3>
              <div className="checkout-items-preview">
                {cartItems.map((item) => (
                  <div key={item.foodItem._id} className="checkout-item-preview-row">
                    <span className="preview-qty">{item.quantity}x</span>
                    <span className="preview-name">{item.foodItem.name}</span>
                    <span className="preview-price">
                      {formatCurrency(item.foodItem.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <PriceSummary />

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-block btn-lg mt-3 place-order-btn"
            >
              {loading ? 'Processing Order...' : `Place Order • ${formatCurrency(finalTotal)}`}
              {!loading && <ArrowRight size={18} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
