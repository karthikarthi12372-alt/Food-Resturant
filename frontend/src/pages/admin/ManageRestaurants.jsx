import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageRestaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [cuisine, setCuisine] = useState('');
  const [image, setImage] = useState('');
  const [rating, setRating] = useState(4.5);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/restaurants');
      if (res.data.success) {
        setRestaurants(res.data.data);
      }
    } catch (error) {
      setErrorMsg('Error loading restaurants.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleResetForm = () => {
    setName('');
    setDescription('');
    setAddress('');
    setCuisine('');
    setImage('');
    setRating(4.5);
    setIsEditMode(false);
    setEditId(null);
    setShowForm(false);
  };

  const handleEditClick = (rest) => {
    setName(rest.name);
    setDescription(rest.description);
    setAddress(rest.address);
    setCuisine(rest.cuisine);
    setImage(rest.image || '');
    setRating(rest.rating || 4.5);
    setEditId(rest._id);
    setIsEditMode(true);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name || !description || !address || !cuisine) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    const payload = {
      name,
      description,
      address,
      cuisine,
      image,
      rating: parseFloat(rating),
    };

    try {
      if (isEditMode) {
        const res = await axios.put(`/restaurants/${editId}`, payload);
        if (res.data.success) {
          setSuccessMsg('Restaurant updated successfully!');
          fetchRestaurants();
          handleResetForm();
        }
      } else {
        const res = await axios.post('/restaurants', payload);
        if (res.data.success) {
          setSuccessMsg('Restaurant added successfully!');
          fetchRestaurants();
          handleResetForm();
        }
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Error saving restaurant details.');
    }
  };

  const handleDeleteClick = async (id, restName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${restName}"? This will cascadingly delete ALL menu items associated with this restaurant.`
    );
    if (!confirmDelete) return;

    try {
      setErrorMsg('');
      setSuccessMsg('');
      const res = await axios.delete(`/restaurants/${id}`);
      if (res.data.success) {
        setSuccessMsg(`Restaurant "${restName}" removed successfully.`);
        fetchRestaurants();
      }
    } catch (error) {
      setErrorMsg('Failed to delete restaurant.');
    }
  };

  return (
    <div className="manage-restaurants fade-in">
      <div className="admin-action-header">
        <h2>Manage Restaurants</h2>
        <button 
          className="btn btn-primary"
          onClick={() => { if (showForm) handleResetForm(); else setShowForm(true); }}
        >
          {showForm ? '✕ Close Form' : '➕ Add Restaurant'}
        </button>
      </div>

      {successMsg && <div className="alert-box success-alert glass-panel">✅ {successMsg}</div>}
      {errorMsg && <div className="alert-box error-alert glass-panel">⚠️ {errorMsg}</div>}

      {/* Add / Edit Form Panel */}
      {showForm && (
        <div className="admin-form-panel glass-panel fade-in">
          <h3>{isEditMode ? 'Edit Restaurant Profile' : 'Add New Restaurant'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Restaurant Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Bella Italia Bistro"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Cuisines (comma separated) *</label>
                <input
                  type="text"
                  className="form-input"
                  value={cuisine}
                  onChange={(e) => setCuisine(e.target.value)}
                  placeholder="e.g. Italian, Pasta, Desserts"
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Cover Image URL</label>
                <input
                  type="url"
                  className="form-input"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://example.com/cover.jpg"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Default Rating (1 - 5)</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="5"
                  className="form-input"
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Restaurant Description *</label>
              <textarea
                className="form-input"
                rows="2"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary of the dining experience, specials, or atmosphere..."
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Full Address Location *</label>
              <input
                type="text"
                className="form-input"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. 101 Gourmet Way, Tech District"
                required
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={handleResetForm}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {isEditMode ? 'Update Restaurant' : 'Save Restaurant'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Restaurants List Table */}
      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="recent-activity-section glass-panel">
          {restaurants.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No restaurants added yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Cuisine</th>
                    <th>Address</th>
                    <th>Rating</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {restaurants.map((rest) => (
                    <tr key={rest._id}>
                      <td>
                        <img 
                          src={rest.image} 
                          alt={rest.name} 
                          style={{ width: '50px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} 
                        />
                      </td>
                      <td style={{ fontWeight: '700', color: 'var(--text-white)' }}>{rest.name}</td>
                      <td>{rest.cuisine}</td>
                      <td>{rest.address}</td>
                      <td>⭐ {rest.rating.toFixed(1)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => handleEditClick(rest)}>
                            ✏️ Edit
                          </button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDeleteClick(rest._id, rest.name)}>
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

export default ManageRestaurants;
