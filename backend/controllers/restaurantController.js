import Restaurant from '../models/Restaurant.js';
import MenuItem from '../models/MenuItem.js';

// @desc    Get all restaurants
// @route   GET /api/restaurants
// @access  Public
export const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({}).sort({ name: 1 });
    res.json({ success: true, count: restaurants.length, data: restaurants });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single restaurant
// @route   GET /api/restaurants/:id
// @access  Public
export const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
      res.json({ success: true, data: restaurant });
    } else {
      res.status(404).json({ success: false, message: 'Restaurant not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a restaurant
// @route   POST /api/restaurants
// @access  Private/Admin
export const createRestaurant = async (req, res) => {
  try {
    const { name, description, address, cuisine, image, rating } = req.body;

    const restaurant = new Restaurant({
      name,
      description,
      address,
      cuisine,
      image: image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80', // Beautiful fallback cover
      rating: rating || 4.5,
    });

    const createdRestaurant = await restaurant.save();
    res.status(201).json({ success: true, data: createdRestaurant });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update a restaurant
// @route   PUT /api/restaurants/:id
// @access  Private/Admin
export const updateRestaurant = async (req, res) => {
  try {
    const { name, description, address, cuisine, image, rating } = req.body;

    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
      restaurant.name = name || restaurant.name;
      restaurant.description = description || restaurant.description;
      restaurant.address = address || restaurant.address;
      restaurant.cuisine = cuisine || restaurant.cuisine;
      restaurant.image = image !== undefined ? image : restaurant.image;
      restaurant.rating = rating !== undefined ? rating : restaurant.rating;

      const updatedRestaurant = await restaurant.save();
      res.json({ success: true, data: updatedRestaurant });
    } else {
      res.status(404).json({ success: false, message: 'Restaurant not found' });
    }
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete a restaurant
// @route   DELETE /api/restaurants/:id
// @access  Private/Admin
export const deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (restaurant) {
      // Also delete all menu items associated with this restaurant
      await MenuItem.deleteMany({ restaurant: restaurant._id });
      await Restaurant.findByIdAndDelete(req.params.id);
      
      res.json({ success: true, message: 'Restaurant and its menu items removed successfully' });
    } else {
      res.status(404).json({ success: false, message: 'Restaurant not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
