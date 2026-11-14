import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { formatCurrency } from '../utils/currency';
import {
  CheckCircle,
  Clock,
  MapPin,
  ShoppingBag,
  ArrowRight,
  ClipboardList,
  AlertCircle
} from 'lucide-react';

const OrderConfirmation = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const response = await api.get(`/orders/${id}`);
        if (response.data.success) {
          setOrder(response.data.data);
        }
      } catch (err) {
        console.error('Failed to load order confirmation:', err);
        setError('Could not retrieve order details.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="confirmation-page">
        <div className="container">
          <LoadingSpinner text="Loading order confirmation..." />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="confirmation-page">
        <div className="container">
          <div className="error-box card">
            <AlertCircle size={32} />
            <h3>Unable to Load Order</h3>
            <p>{error || 'Order not found.'}</p>
            <Link to="/my-orders" className="btn btn-primary btn-sm mt-3">
              Go to My Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="confirmation-page animate-fade-in">
      <div className="container confirmation-container">
        {/* Success Celebration Card */}
        <div className="confirmation-hero card">
          <div className="success-icon-badge">
            <CheckCircle size={52} className="check-icon" />
          </div>

          <h1 className="confirmation-title">Order Placed Successfully!</h1>
          <p className="confirmation-subtitle">
            Thank you, <strong>{order.customerName}</strong>! Your delicious order has been received by the kitchen.
          </p>

          <div className="order-id-pill">
            <span>Order Reference ID:</span>
            <strong>#{order._id}</strong>
          </div>

          <div className="eta-badge-row">
            <div className="eta-card">
              <Clock size={20} className="icon-orange" />
              <div>
                <span className="eta-title">Estimated Delivery</span>
                <span className="eta-time">30 - 45 Minutes</span>
              </div>
            </div>

            <div className="eta-card">
              <ShoppingBag size={20} className="icon-orange" />
              <div>
                <span className="eta-title">Payment Mode</span>
                <span className="eta-time">{order.paymentMethod}</span>
              </div>
            </div>
          </div>

          <div className="confirmation-actions">
            <Link to={`/orders/${order._id}`} className="btn btn-primary btn-lg">
              <ClipboardList size={18} /> Track Order Live
            </Link>
            <Link to="/menu" className="btn btn-secondary btn-lg">
              Continue Shopping <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Order Receipt Summary */}
        <div className="receipt-card card mt-4">
          <h2 className="receipt-heading">Receipt & Delivery Overview</h2>

          {/* Delivery Address */}
          <div className="receipt-address-box">
            <MapPin size={20} className="icon-orange" />
            <div>
              <p className="address-label">Delivery Address</p>
              <p className="address-text">
                {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.postalCode}
              </p>
              {order.deliveryAddress.instructions && (
                <p className="address-notes">Note: {order.deliveryAddress.instructions}</p>
              )}
            </div>
          </div>

          {/* Items Table */}
          <div className="receipt-items-list">
            <h3 className="receipt-subheading">Items Ordered</h3>
            {order.items.map((item, idx) => (
              <div key={idx} className="receipt-item-row">
                <div className="receipt-item-info">
                  <span className="receipt-qty">{item.quantity}x</span>
                  <span className="receipt-name">{item.name}</span>
                </div>
                <span className="receipt-price">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Cost Breakdown */}
          <div className="receipt-totals">
            <div className="receipt-total-row">
              <span>Subtotal:</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="receipt-total-row">
              <span>Delivery Fee:</span>
              <span>{order.deliveryFee === 0 ? 'FREE' : formatCurrency(order.deliveryFee)}</span>
            </div>
            <div className="receipt-total-divider"></div>
            <div className="receipt-total-row final-row">
              <span>Grand Total:</span>
              <span className="receipt-grand-total">{formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
