import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartRestaurant, setCartRestaurant] = useState(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem('cartItems');
    const storedRest = localStorage.getItem('cartRestaurant');
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
    if (storedRest) {
      setCartRestaurant(JSON.parse(storedRest));
    }
  }, []);

  // Sync cart to localStorage
  const saveCart = (items, restaurant) => {
    setCartItems(items);
    setCartRestaurant(restaurant);
    localStorage.setItem('cartItems', JSON.stringify(items));
    if (restaurant) {
      localStorage.setItem('cartRestaurant', JSON.stringify(restaurant));
    } else {
      localStorage.removeItem('cartRestaurant');
    }
  };

  // Add Item to Cart
  const addToCart = (item, restaurant) => {
    // Check if item is from a different restaurant
    if (cartRestaurant && cartRestaurant._id !== restaurant._id) {
      const confirmClear = window.confirm(
        `Your cart contains items from "${cartRestaurant.name}". Would you like to clear the cart and add items from "${restaurant.name}" instead?`
      );
      if (confirmClear) {
        const newItems = [{ ...item, quantity: 1 }];
        saveCart(newItems, restaurant);
        return true;
      } else {
        return false;
      }
    }

    // Add or increment quantity
    const existingItem = cartItems.find((ci) => ci._id === item._id);
    let newItems;
    if (existingItem) {
      newItems = cartItems.map((ci) =>
        ci._id === item._id ? { ...ci, quantity: ci.quantity + 1 } : ci
      );
    } else {
      newItems = [...cartItems, { ...item, quantity: 1 }];
    }
    
    saveCart(newItems, restaurant);
    return true;
  };

  // Remove Item
  const removeFromCart = (itemId) => {
    const newItems = cartItems.filter((ci) => ci._id !== itemId);
    const newRestaurant = newItems.length === 0 ? null : cartRestaurant;
    saveCart(newItems, newRestaurant);
  };

  // Update Quantity
  const updateQuantity = (itemId, amount) => {
    const newItems = cartItems.map((ci) => {
      if (ci._id === itemId) {
        const newQty = ci.quantity + amount;
        return newQty > 0 ? { ...ci, quantity: newQty } : ci;
      }
      return ci;
    }).filter(ci => ci.quantity > 0);

    const newRestaurant = newItems.length === 0 ? null : cartRestaurant;
    saveCart(newItems, newRestaurant);
  };

  // Clear Cart
  const clearCart = () => {
    saveCart([], null);
  };

  // Helpers
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartRestaurant,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
