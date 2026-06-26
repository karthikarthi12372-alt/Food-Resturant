import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, cartRestaurant, updateQuantity, removeFromCart, cartTotal, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Set default address if user is logged in
  useEffect(() => {
    if (user && user.address) {
      setDeliveryAddress(user.address);
    }
  }, [user]);

  const deliveryFee = cartItems.length > 0 ? 3.99 : 0;
  const grandTotal = cartTotal + deliveryFee;

  const handlePlaceOrder = async () => {
    setErrorMsg('');
    if (!user) {
      navigate('/login');
      return;
    }

    if (!deliveryAddress.trim()) {
      setErrorMsg('Please enter a delivery address.');
      return;
    }

    try {
      setLoading(true);
      // Map cartItems to matching backend Order schema items
      const orderItems = cartItems.map((item) => ({
        menuItem: item._id,
        quantity: item.quantity,
        price: item.price,
      }));

      const payload = {
        restaurant: cartRestaurant._id,
        items: orderItems,
        totalAmount: parseFloat(grandTotal.toFixed(2)),
        deliveryAddress,
        paymentMethod,
      };

      const res = await axios.post('/orders', payload);

      if (res.data.success) {
        setOrderSuccess(true);
        clearCart();
        // Redirect to profile after 3 seconds
        setTimeout(() => {
          navigate('/profile');
        }, 3000);
      }
    } catch (error) {
      console.error('Error placing order:', error);
      setErrorMsg(error.response?.data?.message || 'Error occurred while placing the order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="cart-page success-view fade-in">
        <div className="success-card glass-panel">
          <span className="success-icon">🎉</span>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for choosing BiteCraft. Your food is on its way!</p>
          <p className="redirect-text">Redirecting to your order history to track status...</p>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-view fade-in">
        <div className="empty-card glass-panel">
          <span className="empty-icon">🛒</span>
          <h2>Your Cart is Empty</h2>
          <p>Browse our list of gourmet restaurants to add delicious meals to your cart.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Find Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page fade-in">
      <h1 className="page-title">Shopping Cart</h1>
      <p className="cart-subtitle">Ordering from: <strong>🍽️ {cartRestaurant?.name}</strong></p>

      {errorMsg && (
        <div className="error-alert glass-panel">
          ⚠️ {errorMsg}
        </div>
      )}

      <div className="cart-layout">
        {/* Cart Items List */}
        <div className="cart-items-section glass-panel">
          {cartItems.map((item) => (
            <div key={item._id} className="cart-item-row">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p className="cart-item-desc">{item.description}</p>
              </div>
              <div className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</div>
              
              <div className="cart-item-actions">
                <div className="qty-controls glass-panel">
                  <button className="qty-btn" onClick={() => updateQuantity(item._id, -1)}>-</button>
                  <span className="qty-val">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQuantity(item._id, 1)}>+</button>
                </div>
                <button className="delete-item-btn" onClick={() => removeFromCart(item._id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>

        {/* Checkout & Summary Sidebar */}
        <div className="cart-sidebar">
          {/* Order Summary */}
          <div className="summary-card glass-panel">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <hr className="summary-divider" />
            <div className="summary-row grand-total">
              <span>Total Amount</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Delivery & Payment Details */}
          <div className="checkout-card glass-panel">
            <h3>Checkout Details</h3>

            <div className="form-group">
              <label className="form-label">Delivery Address</label>
              <textarea
                className="form-input"
                rows="3"
                placeholder="Enter complete delivery address..."
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select
                className="form-select form-input"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="Cash on Delivery">Cash on Delivery (COD)</option>
                <option value="Card">Credit/Debit Card</option>
                <option value="UPI">UPI / Digital Wallet</option>
              </select>
            </div>

            {user ? (
              <button
                className="btn btn-primary btn-block place-order-btn"
                onClick={handlePlaceOrder}
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            ) : (
              <Link to="/login" className="btn btn-primary btn-block place-order-btn">
                🔒 Login to Checkout
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
