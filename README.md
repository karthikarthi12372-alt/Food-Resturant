# BiteCraft - Food Restaurant Management System (MERN Stack)

BiteCraft is a premium, deployment-ready Food Restaurant Management System built using the MERN stack (MongoDB, Express, React, Node.js) with standard Vanilla CSS for a beautiful, responsive, and responsive user experience. 

It contains features for food ordering, shopping cart logic, real-time delivery status tracking, and an administrative hub to manage catalogues, orders, and users.

---

## 🚀 Key Features

*   **User Registration/Login**: Secure email registration with password encryption using `bcryptjs`.
*   **Role-Based Access Control**: Separate workflows for Customers and Administrators.
*   **Restaurant Management (CRUD)**: Admins can list, add, edit, or delete restaurant listings.
*   **Category Classification (CRUD)**: Admins can group menu catalogues.
*   **Menu Catalog Management (CRUD)**: Admins can manage food item availability, descriptions, pricing, and restaurant bindings.
*   **Order Cart System**: Intuitive cart item additions, deductions, removals, and single-restaurant cart restriction check.
*   **Live Order Tracking**: Interactive stepper illustrating tracking states (`Pending` ➔ `Confirmed` ➔ `Preparing` ➔ `Out For Delivery` ➔ `Delivered`).
*   **Order History**: Detailed summaries of past invoices, items ordered, and delivery logs.
*   **Admin Analytics Dashboard**: High-level statistical cards summarizing total revenue, order count, restaurant directories, and customer registry counts.

---

## 📁 Folder Structure

```text
food-restaurant/
├── backend/
│   ├── config/
│   │   ├── db.js             # Database Mongoose connection
│   │   └── seed.js           # Auto-seeding script (for demo setups)
│   ├── controllers/          # API route controller logic
│   ├── middleware/
│   │   └── authMiddleware.js # JWT & Role authorization guards
│   ├── models/               # MongoDB Mongoose schemas
│   ├── routes/               # Express API endpoints
│   ├── .env                  # Backend variables (PORT, DB, JWT)
│   ├── package.json          # Node dependencies
│   └── server.js             # Express app entrypoint
└── frontend/
    ├── index.html            # Web app entrypoint (SEO optimized)
    ├── package.json          # Frontend dependencies
    ├── vite.config.js        # Vite configurations
    └── src/
        ├── App.jsx           # Main routers & layouts
        ├── main.jsx          # React DOM mounting
        ├── index.css         # Global Vanilla CSS design system
        ├── components/       # Reusable components (Navbar, Footers, cards, etc.)
        ├── context/          # State managers (Auth & Cart Contexts)
        └── pages/            # View pages (Home, Cart, Profile, Admin)
```

---

## 🛠️ Setup & Local Installation

### Prerequisites
*   Node.js (v16+) installed.
*   MongoDB Server running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas URI.

### 1. Clone & Set Up Backend
1.  Navigate to the `backend/` folder:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure variables inside `.env`:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://127.0.0.1:27017/food_restaurant
    JWT_SECRET=super_secret_food_delivery_key_12345
    ```
4.  Start backend server:
    ```bash
    npm run dev
    ```
    *Note: On first boot, the system will detect an empty database and automatically seed sample restaurants, categories, food items, and users.*

### 2. Set Up Frontend
1.  Navigate to the `frontend/` folder:
    ```bash
    cd ../frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Launch React Vite server:
    ```bash
    npm run dev
    ```
4.  Open `http://localhost:5173` in your browser.

---

## 🔑 Demo Login Credentials

For testing and grading convenience, use these pre-seeded accounts:

*   **Customer User**:
    *   *Email:* `user@gmail.com`
    *   *Password:* `user123`
*   **Administrator User**:
    *   *Email:* `admin@gmail.com`
    *   *Password:* `admin123`

---

## 🛰️ REST API Endpoints Map

| Method | Endpoint | Description | Access Protection |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Register new user | Public |
| **POST** | `/api/auth/login` | Authenticate user & fetch token | Public |
| **GET** | `/api/auth/profile` | Retrieve logged user profile details | Protected |
| **PUT** | `/api/auth/profile` | Update logged user profile | Protected |
| **GET** | `/api/auth/users` | List all users | Protected (Admin) |
| **PUT** | `/api/auth/users/:id/role` | Update user role permissions | Protected (Admin) |
| **GET** | `/api/restaurants` | List all restaurants | Public |
| **POST** | `/api/restaurants` | Add new restaurant | Protected (Admin) |
| **PUT** | `/api/restaurants/:id` | Edit restaurant details | Protected (Admin) |
| **DELETE** | `/api/restaurants/:id` | Remove restaurant (cascade removes foods) | Protected (Admin) |
| **GET** | `/api/menu` | List all foods (supports filters `restaurant`, `category`, `search`) | Public |
| **POST** | `/api/menu` | Add menu dish | Protected (Admin) |
| **PUT** | `/api/menu/:id` | Edit menu dish | Protected (Admin) |
| **DELETE** | `/api/menu/:id` | Remove menu dish | Protected (Admin) |
| **GET** | `/api/categories` | List food categories | Public |
| **POST** | `/api/categories` | Add food category | Protected (Admin) |
| **POST** | `/api/orders` | Place a new order | Protected |
| **GET** | `/api/orders/myorders` | Retrieve user order invoice history | Protected |
| **GET** | `/api/orders/:id` | Retrieve tracking status of an order | Protected |
| **PUT** | `/api/orders/:id/status` | Update dispatching status | Protected (Admin) |
| **GET** | `/api/dashboard/stats` | Aggregate dashboard analytical data | Protected (Admin) |

---

## ☁️ Deployment Guide

### Deploying the Backend (e.g., Render)
1.  Sign up on [Render](https://render.com).
2.  Create a new Web Service and link your GitHub repository.
3.  Set environment variables:
    *   `MONGODB_URI` ➔ Set to your MongoDB Atlas connection string.
    *   `JWT_SECRET` ➔ Your production secret key.
    *   `PORT` ➔ `5000` (Render will override if needed).
4.  Build Command: `npm install`
5.  Start Command: `node server.js`

### Deploying the Frontend (e.g., Vercel)
1.  Add `vercel.json` or run deploy on Vercel CLI linked to `frontend/`.
2.  Import repository to [Vercel](https://vercel.com).
3.  Set Root Directory to `frontend`.
4.  Configure Environment Variables:
    *   Set backend base API URL accordingly (or replace hardcoded base URLs with `import.meta.env.VITE_API_URL` if you want dynamic configurations).
5.  Build Command: `npm run build`
6.  Output Directory: `dist`
