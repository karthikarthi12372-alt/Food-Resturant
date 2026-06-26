import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RestaurantCard from '../components/RestaurantCard';
import FoodCard from '../components/FoodCard';
import './Home.css';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null); // category ID

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Load Restaurants
        const restRes = await axios.get('/restaurants');
        setRestaurants(restRes.data.data);

        // Load Categories
        const catRes = await axios.get('/categories');
        setCategories(catRes.data.data);

        // Load all menu items to support global food search
        const menuRes = await axios.get('/menu');
        setMenuItems(menuRes.data.data);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter food items based on category and search query
  const filteredMenuItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory 
      ? item.category?._id === selectedCategory 
      : true;
    const matchesSearch = searchQuery
      ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  // Filter restaurants based on search query or category (cuisine matching)
  const filteredRestaurants = restaurants.filter((rest) => {
    const matchesSearch = searchQuery
      ? rest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rest.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    
    // If a category is selected, we can also highlight restaurants that serve food in that category.
    // For simplicity, we just filter by search.
    return matchesSearch;
  });

  const handleCategorySelect = (categoryId) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null); // Toggle off
    } else {
      setSelectedCategory(categoryId);
    }
  };

  return (
    <div className="home-page fade-in">
      {/* Hero Section */}
      <section className="hero-section glass-panel">
        <div className="hero-content">
          <h1 className="hero-title">Hungry? Discover the Best Flavors Around You</h1>
          <p className="hero-subtitle">Premium dishes from local gourmet kitchens, delivered instantly to your door.</p>
          
          <div className="search-bar-container glass-panel">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by restaurant name, cuisine, or specific dish..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search-btn" onClick={() => setSearchQuery('')}>✕</button>
            )}
          </div>
        </div>
      </section>

      {/* Categories Horizontal Slider */}
      <section className="categories-section">
        <h2 className="section-title">Explore Categories</h2>
        <div className="categories-container">
          {categories.map((cat) => (
            <button
              key={cat._id}
              className={`category-item glass-panel glass-panel-hover ${
                selectedCategory === cat._id ? 'category-active' : ''
              }`}
              onClick={() => handleCategorySelect(cat._id)}
            >
              <img src={cat.image} alt={cat.name} className="category-img" />
              <span className="category-name">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Main Lists Section */}
      {loading ? (
        <div className="spinner"></div>
      ) : (
        <div className="home-content-wrapper">
          {/* If there's an active category or search query, show matching food dishes first */}
          {(selectedCategory || searchQuery) && (
            <section className="food-search-results-section">
              <div className="results-header">
                <h2 className="section-title">
                  Dishes matching filter
                  {selectedCategory && ` in "${categories.find(c => c._id === selectedCategory)?.name}"`}
                  {searchQuery && ` for "${searchQuery}"`}
                </h2>
                <span className="results-count">{filteredMenuItems.length} items found</span>
              </div>
              
              {filteredMenuItems.length === 0 ? (
                <div className="empty-results glass-panel">
                  <p>No food dishes match your search/filter criteria. Try exploring different combinations.</p>
                </div>
              ) : (
                <div className="menu-grid">
                  {filteredMenuItems.map((item) => (
                    <FoodCard
                      key={item._id}
                      menuItem={item}
                      restaurant={item.restaurant} // Populated from API
                    />
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Restaurant Section */}
          <section className="restaurants-section">
            <h2 className="section-title">
              {searchQuery ? 'Matching Restaurants' : 'Featured Restaurants'}
            </h2>
            {filteredRestaurants.length === 0 ? (
              <div className="empty-results glass-panel">
                <p>No restaurants match your search query.</p>
              </div>
            ) : (
              <div className="restaurants-grid">
                {filteredRestaurants.map((rest) => (
                  <RestaurantCard key={rest._id} restaurant={rest} />
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default Home;
