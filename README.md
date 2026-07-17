# 🛍️ Bazario — Full-Stack E-Commerce Marketplace

Bazario is a modern, high-performance, full-stack B2B and retail E-Commerce platform built using the MERN stack (MongoDB, Express, React, Node.js). It includes a fully-featured customer storefront, dynamic cart and wishlist management, order workflows, and a comprehensive administrative dashboard for product and sales management.

**🔗 Live Demo Link:** [Bazario Storefront](https://bazario-store.vercel.app/)

---

## 🚀 Key Features

### 🛒 Customer Storefront
- **Comprehensive Product Catalog:** Browse products across multiple categories (Electronics, Smartphones, Computers, Fashion, Home, Sports, Beauty, Books).
- **Search & Advanced Filtering:** Fast text-based search indexing and interactive filter drawers (by category, subcategory, brand, price range, free shipping, etc.).
- **Dynamic Shopping Cart:** Real-time subtotal, shipping, tax, and discount calculations with persistent state.
- **Wishlist:** Saved products list integrated with React context state.
- **Secure Checkout:** Full shipping address form validation and order placement.
- **Order Tracking:** "My Orders" panel detailing past orders, real-time status updates (Pending, Processing, Shipped, Delivered, Cancelled), and order cancellations.
- **User Authentication:** Robust JWT-based registration and login system with persistent session storage.
- **Responsive Web Design:** Sleek UI optimized for mobile, tablet, and desktop viewports.

### 💼 Admin Panel
- **Dashboard Analytics:** Sales statistics, order status summaries, and transaction charts.
- **Product Management:** CRUD operations to Add, Edit, and Delete products, configure pricing, manage inventory, specify key specifications, and toggle active status.
- **Order Administration:** Global order queue overview with search/filtering capabilities and order status update controls.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | React (v18.3.1), Vite | Client-side UI rendering & bundling |
| **Styling** | Tailwind CSS (v3.4.3), PostCSS | Responsive design system and clean styling layout |
| **Routing** | React Router DOM (v6.23.1) | Client-side routing (including protected user & admin routes) |
| **API Client** | Axios | Frontend HTTP communication with backend |
| **Backend** | Node.js, Express.js | REST API server |
| **Database** | MongoDB, Mongoose (v8.24.0) | Document database & schema modeling |
| **Security** | JSON Web Tokens (JWT), BcryptJS | Secure user authentication and password hashing |
| **Process Control**| Concurrently | Parallel execution of client and server servers in development |

---

## 📁 Repository Directory Structure

```
Bazario/
├── client/                     # React Frontend App
│   ├── public/                 # Static assets (images, logos, etc.)
│   ├── src/                    # React Source Files
│   │   ├── api/                # Axios instance & unified API services
│   │   ├── components/         # Shared UI components (Navbar, Footer, Modals, etc.)
│   │   ├── context/            # React Contexts (Auth, Cart, Wishlist, Toast)
│   │   ├── data/               # Local static templates & mock data
│   │   ├── hooks/              # Custom React utility hooks
│   │   ├── pages/              # Page view components
│   │   │   └── admin/          # Administrative panel sub-pages
│   │   ├── utils/              # Client side helper utilities
│   │   ├── App.jsx             # React app routing and providers entry point
│   │   ├── main.jsx            # DOM render entry point
│   │   └── index.css           # Tailwind CSS directives & global animations
│   ├── tailwind.config.js      # Styling configuration & color theme definitions
│   ├── vercel.json             # Single Page Application SPA rewrite rules
│   └── vite.config.js          # Vite build environment configuration
│
├── server/                     # Node.js + Express Backend
│   ├── data/                   # Database seed scripts & migration files
│   ├── middleware/             # Express middlewares (auth protection, error handlers)
│   ├── models/                 # Mongoose schemas (User, Product, Order)
│   ├── routes/                 # Express route handlers
│   │   ├── authRoutes.js       # Auth endpoints (/api/auth)
│   │   ├── orderRoutes.js      # Order workflows (/api/orders)
│   │   └── productRoutes.js    # Product queries (/api/products)
│   ├── index.js                # Express Server startup & DB connection entry point
│   └── package.json            # Server package configurations & dependencies
│
├── Ecommerce Web Design/       # Mockups & UX Design References
├── package.json                # Monorepo root configuration to run client + server
└── README.md                   # Project documentation
```

---

## 🗄️ Database Schemas

### 1. Product Schema ([Product.js](file:///c:/Users/hurai/Documents/Projects/Bazario/server/models/Product.js))
- Fields: `name`, `price`, `originalPrice`, `images` (array), `description`, `category` (enum), `subcategory`, `brand`, `stock`, `rating`, `reviewCount`, `orders`, `freeShipping` (boolean), `badge`, `features` (array), `specifications` (Map), `isActive` (boolean).
- Indexes: Text index on `{ name: 'text', description: 'text' }` for lightning-fast search queries.

### 2. User Schema ([User.js](file:///c:/Users/hurai/Documents/Projects/Bazario/server/models/User.js))
- Fields: `name`, `email` (validated unique email pattern), `password` (hashed with Bcrypt), `role` (enum: `'user'`, `'admin'`), `isActive`.

### 3. Order Schema ([Order.js](file:///c:/Users/hurai/Documents/Projects/Bazario/server/models/Order.js))
- Fields: `orderNumber` (auto-generated format: `BAZ-[timestamp]-[random_digits]`), `user` (ref: User), `items` (embedded product snap-shots containing quantity, price, images), `shippingAddress` (validated address fields), `paymentMethod` (enum: `'cod'`, `'card'`, `'paypal'`), `paymentStatus` (enum: `'pending'`, `'paid'`, `'failed'`, `'refunded'`), `orderStatus` (enum: `'pending'`, `'confirmed'`, `'processing'`, `'shipped'`, `'delivered'`, `'cancelled'`), `statusHistory` (tracking dates of updates), `pricing` (`subtotal`, `shipping`, `tax`, `discount`, `total`).

---

## 📡 API Endpoints

### 🔐 Authentication (`/api/auth`)
* `POST /register` — Register a new customer user.
* `POST /login` — Authenticate credentials and return a signed JWT token.
* `GET /me` — Fetch current logged-in user profile details (JWT Protected).

### 🏷️ Products (`/api/products`)
* `GET /` — Fetch products list (supports search keyword, page number, sorting, category, subcategory, brand filters, etc.).
* `GET /:id` — Get full details of a single product.
* `POST /` — Add a new product (JWT Admin Protected).
* `PUT /:id` — Update a product configuration (JWT Admin Protected).
* `DELETE /:id` — Hard delete a product from store inventory (JWT Admin Protected).

### 📦 Orders (`/api/orders`)
* `POST /` — Place a checkout order (JWT Protected).
* `GET /my-orders` — View logged-in customer's order log (JWT Protected).
* `GET /my-orders/:id` — View details of a specific user order (JWT Protected).
* `PUT /my-orders/:id/cancel` — Cancel a user order before it is processed (JWT Protected).
* `GET /` — List all shop orders (JWT Admin Protected).
* `GET /stats` — Retrieve sales analytics and transaction statistics (JWT Admin Protected).
* `GET /:id` — View details of any order (JWT Admin Protected).
* `PUT /:id/status` — Modify shipping status or payment status (JWT Admin Protected).

---

## ⚡ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) installed locally (v16+ recommended).
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally or a [MongoDB Atlas](https://www.mongodb.com/products/platform/atlas-database) connection string.

### Step 1: Install Dependencies
From the repository root, install packages across the monorepo structure:
```bash
# Install root utility packages (concurrently)
npm install

# Install frontend app dependencies
cd client && npm install

# Install backend server dependencies
cd ../server && npm install
```

### Step 2: Environment Configuration
Create environment variables configuration files in both packages:

#### 1. Server Environment ([server/.env](file:///c:/Users/hurai/Documents/Projects/Bazario/server/.env))
Create [server/.env](file:///c:/Users/hurai/Documents/Projects/Bazario/server/.env) and insert your configurations:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string_or_local_uri
JWT_SECRET=your_secure_jwt_secret_phrase
NODE_ENV=development
```

#### 2. Client Environment ([client/.env](file:///c:/Users/hurai/Documents/Projects/Bazario/client/.env))
Create [client/.env](file:///c:/Users/hurai/Documents/Projects/Bazario/client/.env) and point to the API:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Run Database Seeders (Optional)
To pre-populate your MongoDB database with sample storefront catalog data and an administrator account, run the following scripts in the `server` directory:
```bash
cd server

# Seed product catalog items
npm run seed

# Seed a default administrator credentials
npm run seed:admin

# Seed sample customer orders for analytics
npm run seed:orders
```

---

## 🏃‍♂️ Running the Application

To launch both backend API server and frontend development server concurrently, run the following command in the **root directory**:
```bash
npm run dev
```

Your browser will automatically launch or direct you to:
- **Frontend Storefront:** `http://localhost:5173/` (standard Vite default port)
- **Backend API Status Endpoint:** `http://localhost:5000/`

---

## 🔗 Deployment

- **Frontend hosting:** The project is configured with a `vercel.json` file, allowing easy deployments to **Vercel** with support for client-side single-page routing (SPA).
- **Backend API hosting:** Can be deployed to services like Render, Heroku, or AWS EC2 with MongoDB Atlas. Ensure the `NODE_ENV` environment variable is set to `production` so that index.js automatically serves pre-built client static assets from `client/dist`.
