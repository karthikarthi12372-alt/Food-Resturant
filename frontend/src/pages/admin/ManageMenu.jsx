import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageMenu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [showForm, setShowForm] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [restaurantId, setRestaurantId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch menu catalogue
      const menuRes = await axios.get('/menu');
      setMenuItems(menuRes.data.data);

      // Fetch restaurants for dropdown
      const restRes = await axios.get('/restaurants');
      setRestaurants(restRes.data.data);

      // Fetch categories for dropdown
      const catRes = await axios.get('/categories');
      setCategories(catRes.data.data);
    } catch (error) {
      setErrorMsg('Error loading data catalog.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleResetForm = () => {
    setName('');
    setDescription('');
    setPrice('');
    setImage('');
    setRestaurantId('');
    setCategoryId('');
    setIsAvailable(true);
    setIsEditMode(false);
    setEditId(null);
    setShowForm(false);
  };

  const handleEditClick = (item) => {
    setName(item.name);
    setDescription(item.description);
    setPrice(item.price);
    setImage(item.image || '');
    setRestaurantId(item.restaurant?._id || '');
    setCategoryId(item.category?._id || '');
    setIsAvailable(item.isAvailable);
    setEditId(item._id);
    setIsEditMode(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name || !description || !price || !restaurantId || !categoryId) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    const payload = {
      name,
      description,
      price: parseFloat(price),
      image,
      restaurant: restaurantId,
      category: categoryId,
      isAvailable,
    };

    try {
      if (isEditMode) {
        const res = await axios.put(`/menu/${editId}`, payload);
        if (res.data.success) {
          setSuccessMsg('Menu dish updated successfully!');
          fetchData();
          handleResetForm();
        }
      } else {
        const res = await axios.post('/menu', payload);
        if (res.data.success) {
          setSuccessMsg('New dish added to menu successfully!');
          fetchData();
          handleResetForm();
        }
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Error occurred while saving item.');
    }
  };

  const handleDeleteClick = async (id, itemName) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete "${itemName}"?`);
    if (!confirmDelete) return;

    try {
      setErrorMsg('');
      setSuccessMsg('');
      const res = await axios.delete(`/menu/${id}`);
      if (res.data.success) {
        setSuccessMsg(`Dish "${itemName}" deleted successfully.`);
        fetchData();
      }
    } catch (error) {
      setErrorMsg('Failed to delete item.');
    }
  };

  return (
    <div className="manage-menu fade-in">
      <div className="admin-action-header">
        <h2>Manage Menu Catalogue</h2>
        <button 
          className="btn btn-primary"
          onClick={() => { if (showForm) handleResetForm(); else setShowForm(true); }}
        >
          {showForm ? '✕ Close Form' : '➕ Add Menu Item'}
        </button>
      </div>

      {successMsg && <div className="alert-box success-alert glass-panel">✅ {successMsg}</div>}
      {errorMsg && <div className="alert-box error-alert glass-panel">⚠️ {errorMsg}</div>}

      {/* Add / Edit Form Panel */}
      {showForm && (
        <div className="admin-form-panel glass-panel fade-in">
          <h3>{isEditMode ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Dish Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Bacon Avocado Burger"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Price ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-input"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 12.99"
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Restaurant *</label>
                <select
                  className="form-select form-input"
                  value={restaurantId}
                  onChange={(e) => setRestaurantId(e.target.value)}
                  required
                >
                  <option value="">-- Select Restaurant --</option>
                  {restaurants.map((r) => (
                    <option key={r._id} value={r._id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  className="form-select form-input"
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                >
                  <option value="">-- Select Category --</option>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Food Image URL</label>
                <input
                  type="url"
                  className="form-input"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://example.com/food.png"
                />
              </div>

              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px', height: '100%', paddingTop: '30px' }}>
                <input
                  type="checkbox"
                  id="isAvailable"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                  style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                />
                <label htmlFor="isAvailable" className="form-label" style={{ margin: 0, cursor: 'pointer', color: 'var(--text-white)' }}>
                  In Stock / Available for Sale
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Dish Description *</label>
              <textarea
                className="form-input"
                rows="2"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ingredients, sizing details, allergy info..."
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={handleResetForm}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {isEditMode ? 'Update Dish' : 'Save Dish'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Menu Catalogue List */}
      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="recent-activity-section glass-panel">
          {menuItems.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No menu items added yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Restaurant</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          style={{ width: '45px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} 
                        />
                      </td>
                      <td style={{ fontWeight: '700', color: 'var(--text-white)' }}>{item.name}</td>
                      <td>${item.price.toFixed(2)}</td>
                      <td>{item.restaurant?.name || 'Deleted'}</td>
                      <td>{item.category?.name || 'Deleted'}</td>
                      <td>
                        <span className={`badge ${item.isAvailable ? 'badge-delivered' : 'badge-cancelled'}`}>
                          {item.isAvailable ? 'Available' : 'Out of Stock'}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => handleEditClick(item)}>
                            ✏️ Edit
                          </button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDeleteClick(item._id, item.name)}>
                            🗑️ Delete
                          </button>
                        </div>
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

export default ManageMenu;
