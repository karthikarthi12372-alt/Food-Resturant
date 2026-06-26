import React from 'react';
import { Link } from 'react-router-dom';
import './RestaurantCard.css';

const RestaurantCard = ({ restaurant }) => {
  const { _id, name, description, cuisine, image, rating, address } = restaurant;

  return (
    <Link to={`/restaurant/${_id}`} className="restaurant-card glass-panel glass-panel-hover fade-in">
      <div className="restaurant-card-img-wrapper">
        <img src={image} alt={name} className="restaurant-card-img" loading="lazy" />
        <span className="restaurant-card-rating">⭐ {rating.toFixed(1)}</span>
      </div>
      <div className="restaurant-card-content">
        <h3 className="restaurant-card-title">{name}</h3>
        <p className="restaurant-card-cuisine">{cuisine}</p>
        <p className="restaurant-card-desc">{description}</p>
        <div className="restaurant-card-footer">
          <span className="restaurant-card-location">📍 {address.split(',')[0]}</span>
          <span className="restaurant-card-link">View Menu &rarr;</span>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
