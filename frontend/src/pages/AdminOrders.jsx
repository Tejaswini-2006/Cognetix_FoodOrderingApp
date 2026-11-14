import React, { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { formatCurrency } from '../utils/currency';
import {
  ShieldCheck,
  RotateCcw,
  Search,
  Filter,
  ExternalLink,
  ChevronRight,
  Calendar,
  CheckCircle2
} from 'lucide-react';

const STATUS_OPTIONS = ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

const AdminOrders = () => {
  const { user, isAdmin, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/" replace />;
  }

  const fetchOrders = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    else setLoading(true);

    try {
      const url = filterStatus !== 'All' ? `/admin/orders?status=${filterStatus}` : '/admin/orders';
      const response = await api.get(url);
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (err) {
      console.error('Failed to load admin orders:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [filterStatus]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const response = await api.patch(`/admin/orders/${orderId}/status`, {
        status: newStatus,
        note: `Status updated to ${newStatus} by admin portal.`
      });

      if (response.data.success) {
        setOrders((prev) =>
          prev.map((o) => (o._id === orderId ? response.data.data : o))
        );
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  // Filter orders by search
  const filteredOrders = orders.filter((o) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      o._id.toLowerCase().includes(term) ||
      o.customerName?.toLowerCase().includes(term) ||
      o.phone?.includes(term) ||
      o.deliveryAddress?.city?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="admin-page">
      <div className="container">
        {/* Admin Header */}
        <div className="admin-header-row">
          <div>
            <div className="admin-badge-label">
              <ShieldCheck size={16} /> Admin Portal
            </div>
            <h1 className="admin-title">Customer Order Management</h1>
            <p className="admin-subtitle">
              Monitor, track, and update fulfillment progress across all customer orders.
            </p>
          </div>

          <button
            onClick={() => fetchOrders(true)}
            disabled={refreshing}
            className="btn btn-secondary btn-sm refresh-btn"
          >
            <RotateCcw size={15} className={refreshing ? 'spin-icon' : ''} />
            {refreshing ? 'Refreshing...' : 'Refresh Orders'}
          </button>
        </div>

        {/* Toolbar: Status Filter and Search */}
        <div className="admin-toolbar card">
          <div className="admin-status-filters">
            <button
              className={`status-filter-btn ${filterStatus === 'All' ? 'active' : ''}`}
              onClick={() => setFilterStatus('All')}
            >
              All ({orders.length})
            </button>
            {STATUS_OPTIONS.map((st) => (
              <button
                key={st}
                className={`status-filter-btn ${filterStatus === st ? 'active' : ''}`}
                onClick={() => setFilterStatus(st)}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="admin-search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search by customer name, order ID, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="admin-search-input"
            />
          </div>
        </div>

        {/* Orders Table */}
        {loading ? (
          <LoadingSpinner text="Loading orders..." />
        ) : filteredOrders.length === 0 ? (
          <div className="card empty-admin-box">
            <h3>No Orders Found</h3>
            <p>No orders match the selected status or search term.</p>
          </div>
        ) : (
          <div className="admin-orders-table-wrapper card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Date & Time</th>
                  <th>Current Status</th>
                  <th>Update Action</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <span className="table-order-id">
                        #{order._id.substring(order._id.length - 6).toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div className="table-cust-name">{order.customerName}</div>
                      <div className="table-cust-phone">{order.phone}</div>
                    </td>
                    <td>
                      <span className="table-item-count">
                        {order.items.reduce((acc, i) => acc + i.quantity, 0)} items
                      </span>
                    </td>
                    <td>
                      <strong className="table-total">{formatCurrency(order.total)}</strong>
                    </td>
                    <td className="table-date">
                      {new Date(order.createdAt).toLocaleDateString([], {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td>
                      <span className={`status-pill status-${order.orderStatus.toLowerCase().replace(/\s+/g, '-')}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td>
                      <select
                        value={order.orderStatus}
                        disabled={updatingId === order._id}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className="table-status-select"
                        aria-label="Change order status"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <Link
                        to={`/orders/${order._id}`}
                        className="table-action-link"
                        title="View Full Order Details"
                      >
                        <ExternalLink size={16} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
