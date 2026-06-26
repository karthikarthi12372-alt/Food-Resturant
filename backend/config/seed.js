import User from '../models/User.js';
import Restaurant from '../models/Restaurant.js';
import Category from '../models/Category.js';
import MenuItem from '../models/MenuItem.js';
import Order from '../models/Order.js';

const seedDatabase = async () => {
  try {
    // 1. Check if database has already been seeded
    const usersCount = await User.countDocuments({});
    if (usersCount > 0) {
      console.log('Database already contains data, skipping auto-seeding.');
      return;
    }

    console.log('Database is empty. Starting database auto-seeding...');

    // 2. Clear anything existing just in case
    await User.deleteMany({});
    await Restaurant.deleteMany({});
    await Category.deleteMany({});
    await MenuItem.deleteMany({});
    await Order.deleteMany({});

    // 3. Create Users (passwords will be hashed in pre-save hook)
    const adminUser = await User.create({
      name: 'John Admin',
      email: 'admin@gmail.com',
      password: 'admin123',
      role: 'admin',
      phone: '+1 234 567 8900',
      address: '777 Admin Towers, Suite 100, Tech City',
    });

    const standardUser = await User.create({
      name: 'Jane Customer',
      email: 'user@gmail.com',
      password: 'user123',
      role: 'user',
      phone: '+1 987 654 3210',
      address: '123 Sweet Home Street, Apartment 4B, FoodVille',
    });

    console.log('Seeded Users: admin@gmail.com (admin123), user@gmail.com (user123)');

    // 4. Create Categories
    const categoriesData = [
      { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=200&q=80' },
      { name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=200&q=80' },
      { name: 'Chinese', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=200&q=80' },
      { name: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&q=80' },
      { name: 'Beverages', image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=200&q=80' },
    ];
    
    const seededCategories = await Category.insertMany(categoriesData);
    console.log(`Seeded ${seededCategories.length} categories.`);

    // Find category ids
    const pizzaCat = seededCategories.find(c => c.name === 'Pizza')._id;
    const burgerCat = seededCategories.find(c => c.name === 'Burgers')._id;
    const chineseCat = seededCategories.find(c => c.name === 'Chinese')._id;
    const dessertCat = seededCategories.find(c => c.name === 'Desserts')._id;
    const beverageCat = seededCategories.find(c => c.name === 'Beverages')._id;

    // 5. Create Restaurants
    const restaurantsData = [
      {
        name: 'The Pizza Haven',
        description: 'Authentic stone-baked Italian pizzas with fresh, organic ingredients.',
        address: '456 Gourmet Boulevard, Downtown',
        cuisine: 'Italian, Pizza',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
        rating: 4.8,
      },
      {
        name: 'Burger & Co.',
        description: 'Juicy, flame-grilled craft burgers served with hand-cut fries and milkshakes.',
        address: '789 Grill Avenue, Midtown',
        cuisine: 'American, Fast Food',
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
        rating: 4.6,
      },
      {
        name: 'Golden Dragon Cuisine',
        description: 'Traditional Chinese favorites, delicious dim sums, and wok-fried noodles.',
        address: '321 Chinatown Alley, East District',
        cuisine: 'Asian, Chinese',
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80',
        rating: 4.4,
      },
      {
        name: 'Sweet Tooth Confectionery',
        description: 'Artisanal cupcakes, gourmet pastries, decadent cakes, and luxury ice creams.',
        address: '88 Sugar Lane, Uptown',
        cuisine: 'Desserts, Bakery',
        image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&w=600&q=80',
        rating: 4.9,
      },
    ];

    const seededRestaurants = await Restaurant.insertMany(restaurantsData);
    console.log(`Seeded ${seededRestaurants.length} restaurants.`);

    const pizzaHaven = seededRestaurants.find(r => r.name === 'The Pizza Haven')._id;
    const burgerCo = seededRestaurants.find(r => r.name === 'Burger & Co.')._id;
    const goldenDragon = seededRestaurants.find(r => r.name === 'Golden Dragon Cuisine')._id;
    const sweetTooth = seededRestaurants.find(r => r.name === 'Sweet Tooth Confectionery')._id;

    // 6. Create Menu Items
    const menuItemsData = [
      // The Pizza Haven
      {
        name: 'Margherita Classica Pizza',
        description: 'San Marzano tomatoes, fresh buffalo mozzarella, fresh basil, and extra virgin olive oil.',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=300&q=80',
        category: pizzaCat,
        restaurant: pizzaHaven,
        isAvailable: true,
      },
      {
        name: 'Double Pepperoni Feast',
        description: 'Loaded with double spicy pepperoni, mozzarella, and marinara sauce on a hand-stretched crust.',
        price: 15.49,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=300&q=80',
        category: pizzaCat,
        restaurant: pizzaHaven,
        isAvailable: true,
      },
      {
        name: 'Garlic Parmesan Knots',
        description: 'Tossed in garlic oil, parmesan cheese, and parsley. Served with a side of warm marinara.',
        price: 5.99,
        image: 'https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=300&q=80',
        category: pizzaCat,
        restaurant: pizzaHaven,
        isAvailable: true,
      },
      {
        name: 'Craft Coca-Cola',
        description: 'Cold-pressed natural cola made with real cane sugar and natural spices.',
        price: 2.99,
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=300&q=80',
        category: beverageCat,
        restaurant: pizzaHaven,
        isAvailable: true,
      },

      // Burger & Co
      {
        name: 'Classic Smash Burger',
        description: 'Two smashed beef patties, cheddar, pickles, shredded lettuce, and house burger sauce.',
        price: 10.99,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80',
        category: burgerCat,
        restaurant: burgerCo,
        isAvailable: true,
      },
      {
        name: 'Bacon Avocado Crispy Burger',
        description: 'Prime beef patty, smoked bacon, fresh avocado, swiss cheese, and garlic aioli.',
        price: 13.99,
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=300&q=80',
        category: burgerCat,
        restaurant: burgerCo,
        isAvailable: true,
      },
      {
        name: 'Sweet Potato Fries',
        description: 'Crispy sweet potato fries served with a side of honey mustard dip.',
        price: 4.49,
        image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=300&q=80',
        category: burgerCat,
        restaurant: burgerCo,
        isAvailable: true,
      },
      {
        name: 'Classic Vanilla Milkshake',
        description: 'Rich, creamy milkshake blended with premium Madagascar vanilla beans and whipped cream.',
        price: 4.99,
        image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=300&q=80',
        category: beverageCat,
        restaurant: burgerCo,
        isAvailable: true,
      },

      // Golden Dragon
      {
        name: 'General Tsos Spicy Chicken',
        description: 'Crispy chicken chunks tossed in a sweet, savory, and spicy chili sauce with broccoli.',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=300&q=80',
        category: chineseCat,
        restaurant: goldenDragon,
        isAvailable: true,
      },
      {
        name: 'Steamed Shrimp Dumplings',
        description: 'Translucent crystal wrappers packed with seasoned fresh prawns. Served with soy ginger sauce.',
        price: 7.99,
        image: 'https://images.unsplash.com/photo-1496116211217-41af195d7722?auto=format&fit=crop&w=300&q=80',
        category: chineseCat,
        restaurant: goldenDragon,
        isAvailable: true,
      },
      {
        name: 'Wok-Fried Vegetable Lo Mein',
        description: 'Stir-fried wheat noodles with carrots, cabbage, mushrooms, and soy-sesame glaze.',
        price: 11.99,
        image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=300&q=80',
        category: chineseCat,
        restaurant: goldenDragon,
        isAvailable: true,
      },

      // Sweet Tooth Confectionery
      {
        name: 'Fudge Lava Cake',
        description: 'Warm chocolate cake with a rich liquid chocolate center. Served with vanilla bean ice cream.',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=300&q=80',
        category: dessertCat,
        restaurant: sweetTooth,
        isAvailable: true,
      },
      {
        name: 'Red Velvet Gourmet Cupcake',
        description: 'Moist red velvet cake topped with vanilla bean cream cheese frosting and red sprinkles.',
        price: 3.99,
        image: 'https://images.unsplash.com/photo-1614707267537-b85acf00c4b8?auto=format&fit=crop&w=300&q=80',
        category: dessertCat,
        restaurant: sweetTooth,
        isAvailable: true,
      },
      {
        name: 'New York Style Cheesecake',
        description: 'Rich, dense, and creamy cheesecake on a buttery graham cracker crust with strawberry puree.',
        price: 7.49,
        image: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&w=300&q=80',
        category: dessertCat,
        restaurant: sweetTooth,
        isAvailable: true,
      },
    ];

    const seededMenuItems = await MenuItem.insertMany(menuItemsData);
    console.log(`Seeded ${seededMenuItems.length} menu items.`);
    
    // 7. Seed 2 Sample Orders so stats don't start at zero
    const order1 = await Order.create({
      user: standardUser._id,
      restaurant: pizzaHaven,
      items: [
        {
          menuItem: seededMenuItems.find(i => i.name === 'Margherita Classica Pizza')._id,
          quantity: 2,
          price: 12.99,
        },
        {
          menuItem: seededMenuItems.find(i => i.name === 'Craft Coca-Cola')._id,
          quantity: 2,
          price: 2.99,
        }
      ],
      totalAmount: 31.96,
      status: 'Delivered',
      deliveryAddress: '123 Sweet Home Street, Apartment 4B, FoodVille',
      paymentMethod: 'UPI',
      paymentStatus: 'Paid',
    });

    const order2 = await Order.create({
      user: standardUser._id,
      restaurant: burgerCo,
      items: [
        {
          menuItem: seededMenuItems.find(i => i.name === 'Classic Smash Burger')._id,
          quantity: 1,
          price: 10.99,
        },
        {
          menuItem: seededMenuItems.find(i => i.name === 'Sweet Potato Fries')._id,
          quantity: 1,
          price: 4.49,
        }
      ],
      totalAmount: 15.48,
      status: 'Preparing',
      deliveryAddress: '123 Sweet Home Street, Apartment 4B, FoodVille',
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending',
    });

    console.log('Seeded 2 Sample Orders.');
    console.log('Database auto-seeding completed successfully!');
  } catch (error) {
    console.error('Error during database seeding:', error.message);
  }
};

export default seedDatabase;
