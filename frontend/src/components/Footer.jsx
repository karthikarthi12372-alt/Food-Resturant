import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>🍔 BiteCraft</h3>
          <p>Delivering flavor and convenience to your doorstep. Crafted for food lovers.</p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Browse Restaurants</a></li>
              <li><a href="/cart">My Cart</a></li>
              <li><a href="/profile">Order Tracking</a></li>
            </ul>
          </div>
          <div className="link-group">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Contact Support</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} BiteCraft. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
