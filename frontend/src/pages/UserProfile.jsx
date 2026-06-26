import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import OrderStepper from '../components/OrderStepper';
import './UserProfile.css';

const UserProfile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  
  // Profile Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [profileLoading, setProfileLoading] = useState(false);

  // Orders State
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  
  // Active Tab
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'profile'

  // Prepopulate profile form fields
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone || '');
      setAddress(user.address || '');
    }
  }, [user]);

  // Load Order History
  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      const res = await axios.get('/orders/myorders');
      if (res.data.success) {
        setOrders(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching user orders:', error);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  // Profile Update handler
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setProfileMsg({ type: '', text: '' });

    if (!name || !email) {
      setProfileMsg({ type: 'error', text: 'Name and email are required.' });
      return;
    }

    setProfileLoading(true);
    const payload = { name, email, phone, address };
    if (password) {
      payload.password = password;
    }

    const result = await updateProfile(payload);
    setProfileLoading(false);

    if (result.success) {
      setProfileMsg({ type: 'success', text: 'Profile updated successfully!' });
      setPassword('');
    } else {
      setProfileMsg({ type: 'error', text: result.message });
    }
  };

  const toggleExpandOrder = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  return (
    <div className="user-profile-page fade-in">
      <h1 className="page-title">User Dashboard</h1>
      <p className="page-subtitle">Manage your personal profile and track live deliveries.</p>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={`tab-btn btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('orders')}
        >
          📋 My Orders & Tracking
        </button>
        <button
          className={`tab-btn btn ${activeTab === 'profile' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('profile')}
        >
          👤 Update Profile Settings
        </button>
      </div>

      {activeTab === 'profile' ? (
        /* Profile CRUD Panel */
        <div className="profile-edit-section glass-panel fade-in">
          <h3>Personal Details</h3>
          <p className="section-desc">Update your delivery address, contact details, and account name.</p>
          
          {profileMsg.text && (
            <div className={`alert-box ${profileMsg.type}-alert glass-panel`}>
              {profileMsg.type === 'success' ? '✅' : '⚠️'} {profileMsg.text}
            </div>
          )}

          <form onSubmit={handleProfileUpdate} className="profile-form">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Update Password (Leave blank to keep current)</label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="New password (min 6 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Delivery Address</label>
              <textarea
                className="form-input"
                rows="3"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" disabled={profileLoading}>
              {profileLoading ? 'Updating Settings...' : 'Save Settings'}
            </button>
          </form>
        </div>
      ) : (
        /* Order History and Live Tracking Panel */
        <div className="order-history-section fade-in">
          {ordersLoading ? (
            <div className="spinner"></div>
          ) : orders.length === 0 ? (
            <div className="empty-orders glass-panel">
              <p>You haven't placed any orders yet.</p>
              <a href="/" className="btn btn-primary" style={{ marginTop: '16px' }}>
                Order Delicious Food Now
              </a>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => {
                const isExpanded = expandedOrderId === order._id;
                const dateStr = new Date(order.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                // Status Badge class matching
                let badgeClass = 'badge-pending';
                if (order.status === 'Confirmed') badgeClass = 'badge-confirmed';
                if (order.status === 'Preparing') badgeClass = 'badge-preparing';
                if (order.status === 'OutForDelivery') badgeClass = 'badge-delivery';
                if (order.status === 'Delivered') badgeClass = 'badge-delivered';
                if (order.status === 'Cancelled') badgeClass = 'badge-cancelled';

                return (
                  <div key={order._id} className="order-card-wrapper glass-panel">
                    {/* Collapsed view header summary */}
                    <div className="order-card-header" onClick={() => toggleExpandOrder(order._id)}>
                      <div className="order-header-main">
                        <h4>🍽️ {order.restaurant?.name || 'Restaurant'}</h4>
                        <span className="order-date">{dateStr}</span>
                      </div>
                      <div className="order-header-side">
                        <span className="order-price">${order.totalAmount.toFixed(2)}</span>
                        <span className={`badge ${badgeClass}`}>{order.status}</span>
                        <button className="expand-indicator-btn">
                          {isExpanded ? '▲' : '▼'}
                        </button>
                      </div>
                    </div>

                    {/* Expanded details and live tracking stepper */}
                    {isExpanded && (
                      <div className="order-card-details fade-in">
                        <div className="tracking-section">
                          <h5>Delivery Progress</h5>
                          {/* Live Tracker component */}
                          <OrderStepper status={order.status} />
                        </div>
                        
                        <div className="order-info-grid">
                          {/* Items invoice list */}
                          <div className="order-items-list">
                            <h5>Receipt Details</h5>
                            {order.items.map((item, idx) => (
                              <div key={idx} className="order-item-detail-row">
                                <span>{item.menuItem?.name || 'Deleted Dish'} x {item.quantity}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                            <hr className="detail-row-divider" />
                            <div className="order-item-detail-row total-row">
                              <span>Grand Total</span>
                              <span>${order.totalAmount.toFixed(2)}</span>
                            </div>
                          </div>

                          {/* Logistics / Delivery address */}
                          <div className="order-delivery-details">
                            <h5>Logistics & Billing</h5>
                            <p><strong>📍 Delivery Address:</strong> {order.deliveryAddress}</p>
                            <p><strong>💳 Payment Method:</strong> {order.paymentMethod}</p>
                            <p>
                              <strong>💵 Payment Status: </strong> 
                              <span className={`payment-status-pill ${order.paymentStatus === 'Paid' ? 'paid' : 'unpaid'}`}>
                                {order.paymentStatus}
                              </span>
                            </p>
                          </div>
                        </div>
                        
                        <div className="details-footer">
                          <button className="btn btn-secondary btn-sm" onClick={fetchOrders}>
                            🔄 Refresh Tracking Status
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UserProfile;
