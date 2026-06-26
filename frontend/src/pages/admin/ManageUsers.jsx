import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const { user: currentUser } = useContext(AuthContext);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/auth/users');
      if (res.data.success) {
        setUsers(res.data.data);
      }
    } catch (error) {
      setErrorMsg('Error loading users registry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, targetUserName, newRole) => {
    // Safety check: Cannot demote yourself
    if (userId === currentUser._id) {
      setErrorMsg('Security Block: You cannot change your own administrative role.');
      return;
    }

    const confirmChange = window.confirm(
      `Are you sure you want to change the role of "${targetUserName}" to "${newRole}"?`
    );
    if (!confirmChange) return;

    try {
      setErrorMsg('');
      setSuccessMsg('');
      const res = await axios.put(`/auth/users/${userId}/role`, { role: newRole });
      if (res.data.success) {
        setSuccessMsg(`User "${targetUserName}" role updated to "${newRole}" successfully.`);
        fetchUsers();
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Error updating user role.');
    }
  };

  return (
    <div className="manage-users fade-in">
      <h2>Manage User Roles</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
        Audit registered accounts, assign administrative privileges, or demote roles.
      </p>

      {successMsg && <div className="alert-box success-alert glass-panel">✅ {successMsg}</div>}
      {errorMsg && <div className="alert-box error-alert glass-panel">⚠️ {errorMsg}</div>}

      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="recent-activity-section glass-panel">
          {users.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No users found.</p>
          ) : (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Name</th>
                    <th>Email Address</th>
                    <th>Phone</th>
                    <th>Created Date</th>
                    <th>Role Group</th>
                    <th style={{ textAlign: 'right' }}>Assign Permissions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td className="font-mono">{u._id.substring(18)}</td>
                      <td style={{ fontWeight: '700', color: 'var(--text-white)' }}>
                        {u.name} {u._id === currentUser._id && <span style={{ fontStyle: 'italic', opacity: 0.5 }}>(You)</span>}
                      </td>
                      <td>{u.email}</td>
                      <td>{u.phone || 'N/A'}</td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge ${u.role === 'admin' ? 'badge-confirmed' : 'badge-pending'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <select
                          className="form-select form-input"
                          style={{ width: '130px', padding: '6px 12px' }}
                          value={u.role}
                          onChange={(e) => handleRoleChange(u._id, u.name, e.target.value)}
                          disabled={u._id === currentUser._id}
                        >
                          <option value="user">Customer</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
