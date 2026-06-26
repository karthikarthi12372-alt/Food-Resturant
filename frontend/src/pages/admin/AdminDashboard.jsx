import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ManageRestaurants from './ManageRestaurants';
import ManageCategories from './ManageCategories';
import ManageMenu from './ManageMenu';
import ManageOrders from './ManageOrders';
import ManageUsers from './ManageUsers';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('stats');

  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      const res = await axios.get('/dashboard/stats');
      if (res.data.success) {
        setStats(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard statistics:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="admin-dashboard-page fade-in">
      <div className="admin-header">
        <h1>Admin Control Panel</h1>
        <p className="admin-subtitle">Monitor restaurant sales statistics, manage catalogues, and dispatch orders.</p>
      </div>

      {/* Tabs Menu */}
      <div className="admin-tabs-nav glass-panel">
        <button 
          className={`admin-tab-link ${activeTab === 'stats' ? 'active' : ''}`}
          onClick={() => { setActiveTab('stats'); fetchStats(); }}
        >
          📊 Stats & Activity
        </button>
        <button 
          className={`admin-tab-link ${activeTab === 'restaurants' ? 'active' : ''}`}
          onClick={() => setActiveTab('restaurants')}
        >
          🍽️ Restaurants
        </button>
        <button 
          className={`admin-tab-link ${activeTab === 'categories' ? 'active' : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          🏷️ Categories
        </button>
        <button 
          className={`admin-tab-link ${activeTab === 'menu' ? 'active' : ''}`}
          onClick={() => setActiveTab('menu')}
        >
          🍔 Menu Catalogue
        </button>
        <button 
          className={`admin-tab-link ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          🛵 Order Manager
        </button>
        <button 
          className={`admin-tab-link ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          👥 User Roles
        </button>
      </div>

      {/* Tab Contents */}
      <div className="admin-tab-content">
        {activeTab === 'stats' && (
          <div className="stats-tab-view fade-in">
            {statsLoading ? (
              <div className="spinner"></div>
            ) : stats ? (
              <>
                {/* Stats Cards Grid */}
                <div className="stats-cards-grid">
                  <div className="stats-card glass-panel">
                    <span className="stats-card-icon revenue">💵</span>
                    <div className="stats-card-info">
                      <h4>Total Revenue</h4>
                      <p className="stats-val">${stats.totalRevenue.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="stats-card glass-panel">
                    <span className="stats-card-icon orders">🛵</span>
                    <div className="stats-card-info">
                      <h4>Total Orders</h4>
                      <p className="stats-val">{stats.counts.orders}</p>
                    </div>
                  </div>

                  <div className="stats-card glass-panel">
                    <span className="stats-card-icon restaurants">🍽️</span>
                    <div className="stats-card-info">
                      <h4>Restaurants</h4>
                      <p className="stats-val">{stats.counts.restaurants}</p>
                    </div>
                  </div>

                  <div className="stats-card glass-panel">
                    <span className="stats-card-icon users">👥</span>
                    <div className="stats-card-info">
                      <h4>Active Customers</h4>
                      <p className="stats-val">{stats.counts.users}</p>
                    </div>
                  </div>
                </div>

                {/* Recent Activity Table */}
                <div className="recent-activity-section glass-panel">
                  <h3>Recent Orders Activity</h3>
                  {stats.recentOrders.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', padding: '20px 0' }}>No recent orders placed.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Restaurant</th>
                            <th>Total Price</th>
                            <th>Order Date</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {stats.recentOrders.map((ord) => {
                            let badgeClass = 'badge-pending';
                            if (ord.status === 'Confirmed') badgeClass = 'badge-confirmed';
                            if (ord.status === 'Preparing') badgeClass = 'badge-preparing';
                            if (ord.status === 'OutForDelivery') badgeClass = 'badge-delivery';
                            if (ord.status === 'Delivered') badgeClass = 'badge-delivered';
                            if (ord.status === 'Cancelled') badgeClass = 'badge-cancelled';

                            return (
                              <tr key={ord._id}>
                                <td className="font-mono">{ord._id.substring(18)}</td>
                                <td>{ord.user?.name || 'Deleted Account'}</td>
                                <td>{ord.restaurant?.name || 'Deleted'}</td>
                                <td>${ord.totalAmount.toFixed(2)}</td>
                                <td>{new Date(ord.createdAt).toLocaleDateString()}</td>
                                <td>
                                  <span className={`badge ${badgeClass}`}>{ord.status}</span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <p>Failed to load dashboard metrics.</p>
            )}
          </div>
        )}

        {activeTab === 'restaurants' && <ManageRestaurants />}
        {activeTab === 'categories' && <ManageCategories />}
        {activeTab === 'menu' && <ManageMenu />}
        {activeTab === 'orders' && <ManageOrders />}
        {activeTab === 'users' && <ManageUsers />}
      </div>
    </div>
  );
};

export default AdminDashboard;
