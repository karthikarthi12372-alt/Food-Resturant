import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/orders');
      if (res.data.success) {
        setOrders(res.data.data);
      }
    } catch (error) {
      setErrorMsg('Error fetching orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setErrorMsg('');
      setSuccessMsg('');
      const res = await axios.put(`/orders/${orderId}/status`, { status: newStatus });
      if (res.data.success) {
        setSuccessMsg(`Order status updated successfully to "${newStatus}".`);
        // Refresh local orders list
        fetchOrders();
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Error updating order status.');
    }
  };

  const toggleExpand = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  return (
    <div className="manage-orders fade-in">
      <h2>Manage Delivery Orders</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
        Track overall shipping queues, invoice payment states, and update tracking stages.
      </p>

      {successMsg && <div className="alert-box success-alert glass-panel">✅ {successMsg}</div>}
      {errorMsg && <div className="alert-box error-alert glass-panel">⚠️ {errorMsg}</div>}

      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="recent-activity-section glass-panel">
          {orders.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No orders placed yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="admin-table" style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer Name</th>
                    <th>Restaurant</th>
                    <th>Total Price</th>
                    <th>Order Date</th>
                    <th>Update Tracking Status</th>
                    <th style={{ textAlign: 'right' }}>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((ord) => {
                    const isExpanded = expandedOrderId === ord._id;
                    const dateStr = new Date(ord.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    });

                    return (
                      <React.Fragment key={ord._id}>
                        <tr>
                          <td className="font-mono">{ord._id.substring(18)}</td>
                          <td style={{ fontWeight: '600', color: 'var(--text-white)' }}>
                            {ord.user?.name || 'Deleted Account'}
                          </td>
                          <td>{ord.restaurant?.name || 'Deleted Restaurant'}</td>
                          <td style={{ fontWeight: '700' }}>${ord.totalAmount.toFixed(2)}</td>
                          <td>{dateStr}</td>
                          <td>
                            <select
                              className="form-select form-input"
                              style={{ width: '160px', padding: '6px 12px' }}
                              value={ord.status}
                              onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                            >
                              <option value="Pending">📝 Pending</option>
                              <option value="Confirmed">👍 Confirmed</option>
                              <option value="Preparing">🍳 Preparing</option>
                              <option value="OutForDelivery">🛵 Out For Delivery</option>
                              <option value="Delivered">🎁 Delivered</option>
                              <option value="Cancelled">❌ Cancelled</option>
                            </select>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => toggleExpand(ord._id)}>
                              {isExpanded ? '▲ Hide' : '▼ View'}
                            </button>
                          </td>
                        </tr>

                        {isExpanded && (
                          <tr>
                            <td colSpan="7" style={{ padding: '0px' }}>
                              <div className="order-expanded-details fade-in" style={{ padding: '24px', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--glass-border)' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px' }}>
                                  
                                  {/* Item details */}
                                  <div>
                                    <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '12px' }}>Items Purchased</h4>
                                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                                      {ord.items.map((item, idx) => (
                                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px', color: 'var(--text-muted)' }}>
                                          <span>{item.menuItem?.name || 'Deleted Dish'} x {item.quantity}</span>
                                          <span>${(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                      ))}
                                      <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '10px 0' }} />
                                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', color: 'var(--text-white)' }}>
                                        <span>Total Amount Paid</span>
                                        <span>${ord.totalAmount.toFixed(2)}</span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Delivery & billing */}
                                  <div>
                                    <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: '12px' }}>Billing & Shipping info</h4>
                                    <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                      <p style={{ marginBottom: '8px' }}>
                                        <strong style={{ color: 'var(--text-white)' }}>📍 Delivery Address:</strong> {ord.deliveryAddress}
                                      </p>
                                      <p style={{ marginBottom: '8px' }}>
                                        <strong style={{ color: 'var(--text-white)' }}>💳 Billing Method:</strong> {ord.paymentMethod}
                                      </p>
                                      <p>
                                        <strong style={{ color: 'var(--text-white)' }}>💵 Payment Status:</strong>{' '}
                                        <span className={`payment-status-pill ${ord.paymentStatus === 'Paid' ? 'paid' : 'unpaid'}`}>
                                          {ord.paymentStatus}
                                        </span>
                                      </p>
                                    </div>
                                  </div>

                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageOrders;
