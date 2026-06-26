import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [image, setImage] = useState('');

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/categories');
      if (res.data.success) {
        setCategories(res.data.data);
      }
    } catch (error) {
      setErrorMsg('Error loading categories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleResetForm = () => {
    setName('');
    setImage('');
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name) {
      setErrorMsg('Category name is required.');
      return;
    }

    try {
      const res = await axios.post('/categories', { name, image });
      if (res.data.success) {
        setSuccessMsg('Food category added successfully!');
        fetchCategories();
        handleResetForm();
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Error occurred while saving category.');
    }
  };

  const handleDeleteClick = async (id, catName) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete category "${catName}"?`);
    if (!confirmDelete) return;

    try {
      setErrorMsg('');
      setSuccessMsg('');
      const res = await axios.delete(`/categories/${id}`);
      if (res.data.success) {
        setSuccessMsg(`Category "${catName}" removed successfully.`);
        fetchCategories();
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Error deleting category.');
    }
  };

  return (
    <div className="manage-categories fade-in">
      <div className="admin-action-header">
        <h2>Manage Categories</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Close Form' : '➕ Add Category'}
        </button>
      </div>

      {successMsg && <div className="alert-box success-alert glass-panel">✅ {successMsg}</div>}
      {errorMsg && <div className="alert-box error-alert glass-panel">⚠️ {errorMsg}</div>}

      {/* Add Form Panel */}
      {showForm && (
        <div className="admin-form-panel glass-panel fade-in">
          <h3>Add New Food Category</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Category Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Burgers, Pizza, Asian"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category Icon / Image URL</label>
                <input
                  type="url"
                  className="form-input"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://example.com/icon.png"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={handleResetForm}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Category List */}
      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="recent-activity-section glass-panel">
          {categories.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No categories created yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image Preview</th>
                    <th>Category Title</th>
                    <th>Created At</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => (
                    <tr key={cat._id}>
                      <td>
                        <img 
                          src={cat.image} 
                          alt={cat.name} 
                          style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '50%' }} 
                        />
                      </td>
                      <td style={{ fontWeight: '700', color: 'var(--text-white)' }}>{cat.name}</td>
                      <td>{new Date(cat.createdAt).toLocaleDateString()}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button 
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteClick(cat._id, cat.name)}
                        >
                          🗑️ Delete
                        </button>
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

export default ManageCategories;
