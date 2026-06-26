import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/login');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setDropdownOpen(false)}>
          <span className="logo-icon">🍔</span>
          <span className="logo-text">Bite<span className="accent">Craft</span></span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className="nav-item">Home</Link>
          
          <Link to="/cart" className="nav-item cart-btn">
            <span>🛒 Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {user ? (
            <div className="nav-user-menu">
              <button 
                className="btn btn-secondary nav-user-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                👤 {user.name.split(' ')[0]} {user.role === 'admin' && <span className="admin-pill">Admin</span>}
              </button>
              
              {dropdownOpen && (
                <div className="user-dropdown glass-panel fade-in">
                  <div className="dropdown-info">
                    <p className="user-name">{user.name}</p>
                    <p className="user-email">{user.email}</p>
                  </div>
                  <hr className="dropdown-divider" />
                  
                  {user.role === 'admin' ? (
                    <Link 
                      to="/admin" 
                      className="dropdown-item" 
                      onClick={() => setDropdownOpen(false)}
                    >
                      💻 Admin Dashboard
                    </Link>
                  ) : (
                    <Link 
                      to="/profile" 
                      className="dropdown-item" 
                      onClick={() => setDropdownOpen(false)}
                    >
                      📋 Track Orders & Profile
                    </Link>
                  )}
                  
                  <button onClick={handleLogout} className="dropdown-item logout-btn">
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
