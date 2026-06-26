import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import FoodCard from '../components/FoodCard';
import './RestaurantDetails.css';

const RestaurantDetails = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        // Fetch restaurant details
        const restRes = await axios.get(`/restaurants/${id}`);
        setRestaurant(restRes.data.data);

        // Fetch menu items for this restaurant
        const menuRes = await axios.get(`/menu?restaurant=${id}`);
        setMenuItems(menuRes.data.data);
      } catch (error) {
        console.error('Error fetching restaurant details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return <div className="spinner"></div>;
  }

  if (!restaurant) {
    return (
      <div className="error-alert glass-panel" style={{ textAlign: 'center', margin: '40px 0' }}>
        <h3>Restaurant not found</h3>
        <p style={{ marginTop: '10px' }}><Link to="/" className="btn btn-secondary">Go Back Home</Link></p>
      </div>
    );
  }

  // Get unique categories present in the menu
  const menuCategories = ['All', ...new Set(menuItems.map((item) => item.category?.name).filter(Boolean))];

  // Filter items based on active category tab
  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter((item) => item.category?.name === activeCategory);

  return (
    <div className="restaurant-details-page fade-in">
      <Link to="/" className="back-btn">&larr; Back to all restaurants</Link>

      {/* Restaurant Header Banner */}
      <section className="restaurant-banner glass-panel" style={{ backgroundImage: `linear-gradient(180deg, rgba(18, 20, 32, 0.4) 0%, rgba(10, 11, 16, 0.95) 100%), url(${restaurant.image})` }}>
        <div className="restaurant-info">
          <span className="info-cuisine">{restaurant.cuisine}</span>
          <h1 className="info-name">{restaurant.name}</h1>
          <p className="info-desc">{restaurant.description}</p>
          <div className="info-meta">
            <span className="meta-rating">⭐ {restaurant.rating.toFixed(1)} / 5</span>
            <span className="meta-divider">|</span>
            <span className="meta-address">📍 {restaurant.address}</span>
          </div>
        </div>
      </section>

      {/* Menu Categories Tab bar */}
      <section className="menu-section">
        <div className="menu-header">
          <h2 className="section-title">Our Menu</h2>
          <div className="menu-tabs">
            {menuCategories.map((cat) => (
              <button
                key={cat}
                className={`menu-tab-btn btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="empty-results glass-panel">
            <p>No dishes are available in this category yet. Check back soon!</p>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <FoodCard
                key={item._id}
                menuItem={item}
                restaurant={restaurant}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default RestaurantDetails;
