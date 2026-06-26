import MenuItem from '../models/MenuItem.js';

// @desc    Get all menu items (with optional filters: restaurant, category, search)
// @route   GET /api/menu
// @access  Public
export const getMenuItems = async (req, res) => {
  try {
    const { restaurant, category, search } = req.query;
    let query = {};

    if (restaurant) {
      query.restaurant = restaurant;
    }

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const menuItems = await MenuItem.find(query)
      .populate('category', 'name')
      .populate('restaurant', 'name')
      .sort({ name: 1 });

    res.json({ success: true, count: menuItems.length, data: menuItems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single menu item
// @route   GET /api/menu/:id
// @access  Public
export const getMenuItemById = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id)
      .populate('category', 'name')
      .populate('restaurant', 'name');

    if (menuItem) {
      res.json({ success: true, data: menuItem });
    } else {
      res.status(404).json({ success: false, message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a menu item
// @route   POST /api/menu
// @access  Private/Admin
export const createMenuItem = async (req, res) => {
  try {
    const { name, description, price, image, category, restaurant, isAvailable } = req.body;

    const menuItem = new MenuItem({
      name,
      description,
      price,
      image: image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80',
      category,
      restaurant,
      isAvailable: isAvailable !== undefined ? isAvailable : true,
    });

    const createdMenuItem = await menuItem.save();
    
    // Fetch newly created menu item with populated references
    const populatedItem = await MenuItem.findById(createdMenuItem._id)
      .populate('category', 'name')
      .populate('restaurant', 'name');

    res.status(201).json({ success: true, data: populatedItem });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update a menu item
// @route   PUT /api/menu/:id
// @access  Private/Admin
export const updateMenuItem = async (req, res) => {
  try {
    const { name, description, price, image, category, restaurant, isAvailable } = req.body;

    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      menuItem.name = name || menuItem.name;
      menuItem.description = description || menuItem.description;
      menuItem.price = price !== undefined ? price : menuItem.price;
      menuItem.image = image !== undefined ? image : menuItem.image;
      menuItem.category = category || menuItem.category;
      menuItem.restaurant = restaurant || menuItem.restaurant;
      menuItem.isAvailable = isAvailable !== undefined ? isAvailable : menuItem.isAvailable;

      const updatedMenuItem = await menuItem.save();
      
      const populatedItem = await MenuItem.findById(updatedMenuItem._id)
        .populate('category', 'name')
        .populate('restaurant', 'name');

      res.json({ success: true, data: populatedItem });
    } else {
      res.status(404).json({ success: false, message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete a menu item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
export const deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      await MenuItem.findByIdAndDelete(req.params.id);
      res.json({ success: true, message: 'Menu item deleted successfully' });
    } else {
      res.status(404).json({ success: false, message: 'Menu item not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
