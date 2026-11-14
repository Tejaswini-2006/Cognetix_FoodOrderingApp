import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import OrderStatusStepper from '../components/OrderStatusStepper';
import LoadingSpinner from '../components/LoadingSpinner';
import { formatCurrency } from '../utils/currency';
import {
  ArrowLeft,
  RotateCcw,
  MapPin,
  Calendar,
  Phone,
  User,
  CreditCard,
  ShieldAlert,
  ShieldCheck,
  Check
} from 'lucide-react';

const OrderDetails = () => {
  const { id } = useParams();
  const { user, isAdmin } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // Admin status update state
  const [newStatus, setNewStatus] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [statusSuccessMsg, setStatusSuccessMsg] = useState('');

  const fetchOrder = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const response = await api.get(`/orders/${id}`);
      if (response.data.success) {
        setOrder(response.data.data);
        setNewStatus(response.data.data.orderStatus);
      }
    } catch (err) {
      console.error('Failed to load order:', err);
      const msg = err.response?.data?.message || 'Failed to retrieve order details.';
      setError(msg);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleAdminStatusUpdate = async (e) => {
    e.preventDefault();
    if (!newStatus || newStatus === order?.orderStatus) return;

    setUpdatingStatus(true);
    setStatusSuccessMsg('');
    try {
      const res = await api.patch(`/admin/orders/${id}/status`, {
        status: newStatus,
        note: statusNote.trim() || `Status changed to ${newStatus}`
      });

      if (res.data.success) {
        setOrder(res.data.data);
        setStatusSuccessMsg(`Status updated to "${newStatus}" successfully!`);
        setStatusNote('');
        setTimeout(() => setStatusSuccessMsg(''), 4000);
      }
    } catch (err) {
      console.error('Admin update failed:', err);
      alert(err.response?.data?.message || 'Failed to update order status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <div className="order-details-page">
        <div className="container">
          <LoadingSpinner text="Fetching order tracking details..." />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-details-page">
        <div className="container">
          <div className="error-box card">
            <ShieldAlert size={36} className="text-danger" />
            <h2>Order Access Restricted</h2>
            <p>{error || 'This order does not exist or you do not have permission to view it.'}</p>
            <Link to="/my-orders" className="btn btn-primary btn-sm mt-3">
              <ArrowLeft size={16} /> Return to My Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="order-details-page">
      <div className="container">
        {/* Navigation Breadcrumb */}
        <div className="details-header-row">
          <Link to="/my-orders" className="back-link">
            <ArrowLeft size={18} /> Back to My Orders
          </Link>

          <button
            onClick={() => fetchOrder(true)}
            disabled={refreshing}
            className="btn btn-secondary btn-sm refresh-btn"
          >
            <RotateCcw size={15} className={refreshing ? 'spin-icon' : ''} />
            {refreshing ? 'Refreshing...' : 'Live Refresh'}
          </button>
        </div>

        {/* Title & Status Summary Card */}
        <div className="order-overview-card card">
          <div className="overview-left">
            <div className="order-code-badge">ORDER #{order._id}</div>
            <h1 className="overview-title">Delivery Status</h1>
            <p className="overview-date">
              <Calendar size={15} /> Placed on {formattedDate}
            </p>
          </div>

          <div className="overview-right">
            <span className="current-status-large-badge">
              {order.orderStatus}
            </span>
          </div>
        </div>

        {/* Visual Workflow Stepper */}
        <OrderStatusStepper currentStatus={order.orderStatus} />

        {/* ADMIN STATUS CONTROLLER (If logged in user is admin) */}
        {isAdmin && (
          <div className="admin-status-control-box card">
            <div className="admin-control-header">
              <ShieldCheck size={20} className="icon-orange" />
              <h3>Administrator Live Status Switcher</h3>
            </div>
            <p className="admin-control-sub">
              As an admin, you can simulate and test kitchen & dispatch progress in real-time.
            </p>

            {statusSuccessMsg && (
              <div className="alert-success card">
                <Check size={18} /> {statusSuccessMsg}
              </div>
            )}

            <form onSubmit={handleAdminStatusUpdate} className="admin-status-form">
              <div className="admin-form-inputs">
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="form-select admin-select"
                >
                  <option value="Placed">Placed</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <input
                  type="text"
                  placeholder="Optional milestone note (e.g. Dispatched with rider)..."
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  className="form-input admin-note-input"
                />

                <button
                  type="submit"
                  disabled={updatingStatus || newStatus === order.orderStatus}
                  className="btn btn-primary admin-update-btn"
                >
                  {updatingStatus ? 'Updating...' : 'Update Status'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Two-Column Details Breakdown */}
        <div className="details-columns-grid">
          {/* Left Column: Ordered Items Receipt */}
          <div className="details-items-col">
            <div className="receipt-items-card card">
              <h2 className="section-card-title">Ordered Items ({order.items.length})</h2>

              <div className="items-table-list">
                {order.items.map((item, idx) => (
                  <div key={idx} className="item-table-row">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80'}
                      alt={item.name}
                      className="item-row-thumbnail"
                    />
                    <div className="item-row-info">
                      <h4 className="item-row-name">{item.name}</h4>
                      <span className="item-row-unit-price">{formatCurrency(item.price)} each</span>
                    </div>
                    <div className="item-row-qty">Qty: {item.quantity}</div>
                    <div className="item-row-total">
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Totals */}
              <div className="order-totals-breakdown">
                <div className="totals-row">
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.subtotal)}</span>
                </div>
                <div className="totals-row">
                  <span>Delivery Fee</span>
                  <span>{order.deliveryFee === 0 ? 'FREE' : formatCurrency(order.deliveryFee)}</span>
                </div>
                <div className="totals-divider"></div>
                <div className="totals-row final-grand-total">
                  <span>Grand Total</span>
                  <span className="grand-price">{formatCurrency(order.total)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Address, Contact & Timeline */}
          <div className="details-info-col">
            {/* Delivery Destination */}
            <div className="info-card card">
              <h3 className="section-card-title">Delivery Information</h3>

              <div className="info-item">
                <User size={18} className="info-icon" />
                <div>
                  <span className="info-label">Customer Name</span>
                  <span className="info-value">{order.customerName}</span>
                </div>
              </div>

              <div className="info-item">
                <Phone size={18} className="info-icon" />
                <div>
                  <span className="info-label">Phone Contact</span>
                  <span className="info-value">{order.phone}</span>
                </div>
              </div>

              <div className="info-item">
                <MapPin size={18} className="info-icon" />
                <div>
                  <span className="info-label">Delivery Address</span>
                  <span className="info-value">
                    {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} {order.deliveryAddress.postalCode}
                  </span>
                  {order.deliveryAddress.instructions && (
                    <span className="info-instructions">
                      Note: {order.deliveryAddress.instructions}
                    </span>
                  )}
                </div>
              </div>

              <div className="info-item">
                <CreditCard size={18} className="info-icon" />
                <div>
                  <span className="info-label">Payment Method</span>
                  <span className="info-value">
                    {order.paymentMethod} ({order.paymentStatus})
                  </span>
                </div>
              </div>
            </div>

            {/* Status Timeline History */}
            {order.statusTimeline && order.statusTimeline.length > 0 && (
              <div className="info-card card mt-3">
                <h3 className="section-card-title">Status History Log</h3>
                <div className="timeline-history-list">
                  {order.statusTimeline.map((item, idx) => (
                    <div key={idx} className="timeline-history-item">
                      <div className="history-bullet"></div>
                      <div className="history-content">
                        <div className="history-header">
                          <strong className="history-status">{item.status}</strong>
                          <span className="history-time">
                            {new Date(item.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        {item.note && <p className="history-note">{item.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
