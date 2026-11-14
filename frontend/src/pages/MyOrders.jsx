import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { formatCurrency } from '../utils/currency';
import {
  RotateCcw,
  Clock,
  ArrowRight,
  Package,
  Calendar,
  DollarSign,
  ChevronRight
} from 'lucide-react';

const statusColorMap = {
  Placed: 'status-placed',
  Confirmed: 'status-confirmed',
  Preparing: 'status-preparing',
  'Out for Delivery': 'status-delivery',
  Delivered: 'status-delivered',
  Cancelled: 'status-cancelled'
};

const MyOrders = () => {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=/my-orders" replace />;
  }

  const fetchOrders = async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const response = await api.get('/orders/my-orders');
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (err) {
      console.error('Failed to load orders:', err);
      setError('Could not fetch order history.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders-page">
      <div className="container">
        {/* Orders Header */}
        <div className="orders-header-row">
          <div>
            <h1 className="orders-title">My Order History</h1>
            <p className="orders-subtitle">
              Track active deliveries and view previous receipts.
            </p>
          </div>

          <button
            onClick={() => fetchOrders(true)}
            disabled={refreshing || loading}
            className="btn btn-secondary btn-sm refresh-btn"
            title="Refresh order statuses"
          >
            <RotateCcw size={16} className={refreshing ? 'spin-icon' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh Status'}
          </button>
        </div>

        {/* Orders List */}
        {loading ? (
          <LoadingSpinner text="Retrieving your orders..." />
        ) : error ? (
          <div className="error-box card">
            <p>{error}</p>
            <button onClick={() => fetchOrders()} className="btn btn-primary btn-sm mt-2">
              Try Again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            type="orders"
            title="No Past Orders Yet"
            message="You haven't placed any food orders yet. Browse our tasty menu and place your first order now!"
            actionText="Explore Food Menu"
            actionLink="/menu"
          />
        ) : (
          <div className="orders-list-grid">
            {orders.map((order) => {
              const statusClass = statusColorMap[order.orderStatus] || 'status-placed';
              const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              });

              return (
                <div key={order._id} className="order-history-card card">
                  <div className="order-card-header">
                    <div>
                      <div className="order-id-tag">#{order._id.substring(order._id.length - 8).toUpperCase()}</div>
                      <div className="order-date-text">
                        <Calendar size={13} /> {formattedDate}
                      </div>
                    </div>

                    <span className={`status-pill ${statusClass}`}>
                      {order.orderStatus}
                    </span>
                  </div>

                  {/* Items Summary Snippet */}
                  <div className="order-card-items-snippet">
                    {order.items.slice(0, 3).map((item, idx) => (
                      <span key={idx} className="item-snippet-tag">
                        {item.quantity}x {item.name}
                      </span>
                    ))}
                    {order.items.length > 3 && (
                      <span className="item-snippet-tag more-tag">
                        +{order.items.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="order-card-footer">
                    <div className="order-cost-box">
                      <span className="cost-label">Total Amount:</span>
                      <strong className="cost-amount">{formatCurrency(order.total)}</strong>
                    </div>

                    <Link to={`/orders/${order._id}`} className="btn btn-outline btn-sm">
                      Track & Details <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
