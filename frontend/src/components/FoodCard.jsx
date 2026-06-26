import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './FoodCard.css';

const FoodCard = ({ menuItem, restaurant }) => {
  const { addToCart, cartItems, updateQuantity } = useContext(CartContext);
  const { _id, name, description, price, image, isAvailable } = menuItem;

  // Check if item is already in cart
  const cartItem = cartItems.find((ci) => ci._id === _id);

  const handleAddToCart = () => {
    if (!isAvailable) return;
    addToCart(menuItem, restaurant);
  };

  return (
    <div className={`food-card glass-panel fade-in ${!isAvailable ? 'out-of-stock' : ''}`}>
      <div className="food-card-img-wrapper">
        <img src={image} alt={name} className="food-card-img" loading="lazy" />
        {!isAvailable && <div className="availability-overlay">Out of Stock</div>}
        <span className="food-card-price">${price.toFixed(2)}</span>
      </div>
      <div className="food-card-content">
        <h4 className="food-card-title">{name}</h4>
        <p className="food-card-desc">{description}</p>
        
        <div className="food-card-footer">
          {cartItem ? (
            <div className="qty-controls glass-panel">
              <button className="qty-btn" onClick={() => updateQuantity(_id, -1)}>-</button>
              <span className="qty-val">{cartItem.quantity}</span>
              <button className="qty-btn" onClick={() => updateQuantity(_id, 1)}>+</button>
            </div>
          ) : (
            <button 
              className="btn btn-primary btn-sm add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={!isAvailable}
            >
              ➕ Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
