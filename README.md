# QuickBite — Full-Stack Online Food Ordering Application
### Cognetix Technology Internship — Task 6 (Master Submission)

[![Full-Stack React & Node.js](https://img.shields.io/badge/Stack-React%20%7C%20Node.js%20%7C%20Express%20%7C%20MongoDB-orange.svg)](https://github.com/Tejaswini-2006/Cognetix_FoodOrderingApp)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen.svg)]()
[![Automated Tests](https://img.shields.io/badge/Tests-15%2F15%20Passing-success.svg)]()
[![Author](https://img.shields.io/badge/Author-Tejaswini%20Rakhunde-blue.svg)](https://github.com/Tejaswini-2006)

---

## 1. Project Overview

**QuickBite** is a complete, production-grade, full-stack online food ordering and delivery web application developed as part of the **Cognetix Technology Full-Stack Developer Internship (Task 6)**. 

The application delivers an appetizing food delivery experience allowing customers to browse handcrafted restaurant delicacies across multiple cuisines, filter by category and dietary preferences, manage an interactive shopping cart, checkout with verified delivery addresses, simulate flexible payment modes, and monitor their order's live status through an interactive visual progress tracker.

All user authentication, cart checkout calculations, prices, inventory availability, and order status tracking are strictly validated and managed through a secure Node.js/Express REST backend backed by MongoDB.

---

## 2. Live Repository & Author Details

- **Project Name:** QuickBite — Online Food Ordering App
- **Developer Name:** Tejaswini Rakhunde
- **GitHub Username:** [Tejaswini-2006](https://github.com/Tejaswini-2006)
- **Target Repository:** [https://github.com/Tejaswini-2006/Cognetix_FoodOrderingApp](https://github.com/Tejaswini-2006/Cognetix_FoodOrderingApp)
- **Task Reference:** Cognetix Technology Full Stack Developer Internship — Task 6

---

## 3. Technology Stack

### Frontend Architecture
- **Framework:** React.js (`^18.3.1`) with Vite (`^6.0.7`) for fast HMR and building
- **Routing:** React Router DOM (v6.28.0) with nested routes, ProtectedRoute, and AdminRoute
- **State Management:** React Context API (`AuthContext` for session & roles; `CartContext` for persistent shopping cart)
- **API Client:** Axios (v1.7.9) with automated Bearer token attachment and 401 interception
- **Icons & Visuals:** Lucide React (`lucide-react`)
- **Typography & Styling:** Google Fonts (`Plus Jakarta Sans` & `Outfit`), CSS custom properties design system with mobile-first responsive layout (tested at 360px, 390px, 768px, 1024px, 1440px)

### Backend Architecture
- **Runtime Environment:** Node.js (ES6+ / CommonJS)
- **Web Framework:** Express.js (v4.21.2)
- **Database & ODM:** MongoDB with Mongoose (v8.9.5)
- **Authentication & Security:** 
  - JSON Web Tokens (`jsonwebtoken`)
  - Password hashing with salt rounds (`bcryptjs`)
  - Request body & parameter validation (`express-validator`)
  - Strict CORS policy & centralized error-handling middleware
- **Logging & Monitoring:** Morgan HTTP logger and healthcheck endpoint (`/api/health`)

### System Architecture Diagram

```mermaid
flowchart LR
    Browser["React 18 + Vite 6 UI\n(localhost:5173)"] --> Proxy["Vite /api Proxy\n(or VITE_API_URL)"]
    Proxy -->|"HTTP / JSON + JWT Bearer"| API["Express 4.21 Server\n(backend/server.js :5000)"]
    API --> Auth["/api/auth (JWT + bcryptjs)"]
    API --> Foods["/api/foods (Catalog, Filter, Admin CRUD)"]
    API --> Orders["/api/orders (Server Price Verification)"]
    API --> Admin["/api/admin (Order Fulfillment Portal)"]
    Auth & Foods & Orders & Admin --> DB[("MongoDB via Mongoose 8.9\n(User, FoodItem, Order)")]
```

---

## 4. Key Features & Implementation Highlights

### 🎨 Visual Design & UX
- **Warm & Appetizing Aesthetic:** Warm cream/off-white background (`#FAF7F2`), vibrant coral/orange brand accents (`#FF5722`), and dark charcoal typography (`#1E232A`).
- **Rich Food Imagery:** High-resolution food assets with automatic fallback handlers.
- **Glassmorphic Navigation:** Sticky header with active route indicators, animated cart counter pill, and user avatar dropdown.
- **Interactive Stepper:** Animated 5-stage order tracking workflow (`Placed` → `Confirmed` → `Preparing` → `Out for Delivery` → `Delivered`).

### 🔐 User Authentication & Authorization
- User registration and login with input validation and normalized email uniqueness.
- Passwords securely hashed with `bcryptjs` (never exposed in API outputs).
- Role-based access control (`user` vs `admin`).
- Unauthenticated browsing allowed; authentication required for checkout, order placement, and order history.
- Pre-configured one-click demo credentials for effortless evaluation:
  - **Demo Customer:** `user@quickbite.com` / `User@123`
  - **Demo Admin:** `admin@quickbite.com` / `Admin@123`

### 🍔 Menu & Category Filtering
- **6 Food Categories:** Gourmet Burgers, Artisan Pizzas, Royal Indian Curries, Wok Chinese, Decadent Desserts, and Refreshing Beverages.
- **Search & Sort:** Instant search by dish or ingredient; sort by Price (Low to High / High to Low), Rating, or Newest.
- **Dietary Filter:** Instant toggle for 🌱 Veg Only or 🍗 Non-Veg.
- **Food Detail Modal:** Nutritional stats (calories, prep time, tags, description) and instant quantity counter.

### 🛒 Shopping Cart & Backend Price Verification
- Add items, adjust quantities, remove items, clear cart.
- Persistent cart state saved in `localStorage`.
- **Free Delivery Rule:** Transparent progress bar indicating amount remaining to unlock **FREE Delivery** (orders $30 and above; otherwise flat $4.99).
- **CRITICAL SECURITY:** During checkout, the backend recalculates every price and verifies item availability against the MongoDB database. The backend never trusts client-submitted totals!

### 📦 Order Placement & History
- Delivery address form with validation (Street, City, State, Postal Code, Landmark notes).
- Payment methods: Cash on Delivery (COD) and Demo Card / UPI (with clear sandbox disclaimer).
- Immediate redirection to celebration Order Confirmation page with estimated delivery time (30-40 min) and receipt breakdown.
- Personal "My Orders" history page with status badges and live status refresh.
- Ownership protection: Users cannot view or tamper with other customers' orders.

### 🛡️ Administrator Order Fulfillment Portal
- Admin-protected portal at `/admin/orders` to view all customer orders.
- Ability to update order status (`Placed` → `Confirmed` → `Preparing` → `Out for Delivery` → `Delivered` or `Cancelled`) in real time.
- Integrated status switcher directly inside Order Details page for admin users to test live tracking animations.

---

## 5. Project Directory Structure

```
Cognetix_FoodOrderingApp/
├── .gitignore
├── .env.example
├── package.json               # Root scripts for dev, build, seed, and test
├── README.md                  # Comprehensive project documentation
├── backend/
│   ├── .env.example
│   ├── .env                   # Local environment configuration
│   ├── package.json
│   ├── server.js              # Express app entrypoint & middleware
│   ├── config/
│   │   └── db.js              # Mongoose database connection
│   ├── controllers/
│   │   ├── authController.js  # Registration, login, profile
│   │   ├── foodController.js  # Catalog, search, filters, CRUD
│   │   └── orderController.js # Checkout, verification, history, status
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT Bearer verification
│   │   ├── adminMiddleware.js # Admin role verification
│   │   ├── errorMiddleware.js # Centralized 404 & error handlers
│   │   └── validationMiddleware.js # express-validator error catcher
│   ├── models/
│   │   ├── User.js            # User schema with bcrypt pre-save hook
│   │   ├── FoodItem.js        # Food item schema with text indexing
│   │   └── Order.js           # Order schema with snapshots & timeline
│   ├── routes/
│   │   ├── authRoutes.js      # /api/auth
│   │   ├── foodRoutes.js      # /api/foods
│   │   ├── orderRoutes.js     # /api/orders
│   │   └── adminRoutes.js     # /api/admin
│   ├── tests/
│   │   └── api.test.js        # Automated integration test suite
│   └── utils/
│       ├── seedData.js        # 24 realistic food items + demo accounts
│       └── seed.js            # Database populator script
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx            # Routing & layout
        ├── main.jsx           # React DOM mount point
        ├── index.css          # Design tokens & base styles
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── FoodCard.jsx
        │   ├── FoodDetailModal.jsx
        │   ├── CategoryFilter.jsx
        │   ├── SearchBar.jsx
        │   ├── PriceSummary.jsx
        │   ├── OrderStatusStepper.jsx
        │   ├── EmptyState.jsx
        │   └── LoadingSpinner.jsx
        ├── context/
        │   ├── AuthContext.jsx # JWT session & user state
        │   └── CartContext.jsx # Shopping cart & subtotal calculations
        ├── pages/
        │   ├── Home.jsx
        │   ├── Menu.jsx
        │   ├── Cart.jsx
        │   ├── Checkout.jsx
        │   ├── OrderConfirmation.jsx
        │   ├── MyOrders.jsx
        │   ├── OrderDetails.jsx
        │   ├── AdminOrders.jsx
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   └── NotFound.jsx
        ├── services/
        │   └── api.js         # Axios instance with interceptors
        └── styles/
            └── custom.css     # Responsive components & animations
```

---

## 6. Installation & Setup Instructions

### Prerequisites
- **Node.js**: v18.0.0 or higher (v22.19.0 recommended)
- **npm**: v9.0.0 or higher
- **MongoDB**: Local MongoDB instance running on `mongodb://127.0.0.1:27017` OR a MongoDB Atlas cluster URI.

### Step 1: Clone the Repository
```bash
git clone https://github.com/Tejaswini-2006/Cognetix_FoodOrderingApp.git
cd Cognetix_FoodOrderingApp
```

### Step 2: Install Backend & Frontend Dependencies
You can install dependencies for both workspaces from the root directory:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root
cd ..
```

### Step 3: Configure Environment Variables

1. **Backend Environment** (`backend/.env`):
Create `backend/.env` (or copy from `backend/.env.example`):
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/quickbite_db
JWT_SECRET=quickbite_super_secret_jwt_key_2026_secure
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

2. **Frontend Environment** (`frontend/.env`):
Optional in local development as Vite automatically reverse-proxies `/api` to `http://localhost:5000`:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 7. Database Seeding

Run the seed script to automatically populate MongoDB with 24 realistic food items across all 6 categories and pre-configured test users:

```bash
cd backend
npm run seed
```

Output:
```
Connecting to MongoDB at: mongodb://127.0.0.1:27017/quickbite_db
MongoDB connected successfully.
Clearing old collections...
Seeding 24 food items...
Successfully seeded 24 food items.
Seeding 2 default users...
Successfully seeded default users:
  - Admin: admin@quickbite.com / Admin@123
  - User:  user@quickbite.com / User@123

--- Database Seeding Completed Successfully! ---
```

---

## 8. Running the Application

### Option A: Running Backend and Frontend in Separate Terminals

**Terminal 1 (Backend Server):**
```bash
cd backend
npm start
# Server starts on http://localhost:5000
```

**Terminal 2 (Frontend Client):**
```bash
cd frontend
npm run dev
# Vite client starts on http://localhost:5173
```

Open your browser and navigate to **`http://localhost:5173/`**.

---

## 9. REST API Endpoint Reference

All backend API routes are prefixed with `/api`.

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register new user with name, email, password, phone |
| `POST` | `/api/auth/login` | Public | Authenticate user & receive JWT token |
| `GET` | `/api/auth/me` | Private | Retrieve currently authenticated user profile |

### Food Menu (`/api/foods`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/foods` | Public | List food items with `search`, `category`, `sort`, `dietary` |
| `GET` | `/api/foods/categories`| Public | Aggregate categories with available dish counts |
| `GET` | `/api/foods/:id` | Public | Get single food item details |
| `POST` | `/api/foods` | Admin | Create a new food item |
| `PUT` | `/api/foods/:id` | Admin | Update existing food item |
| `DELETE`| `/api/foods/:id` | Admin | Remove food item |

### Orders & Checkout (`/api/orders`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/orders` | Private | Checkout endpoint; validates prices & creates order |
| `GET` | `/api/orders/my-orders`| Private | Retrieve orders placed by current user |
| `GET` | `/api/orders/:id` | Private | View order details (protected by ownership check) |

### Admin Management (`/api/admin`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/admin/orders` | Admin | View all orders across the entire system |
| `PATCH`| `/api/admin/orders/:id/status`| Admin | Transition order status (`Confirmed`, `Preparing`, etc.) |

---

## 10. Automated Testing & Verification

QuickBite includes a comprehensive automated test suite testing health, authentication, input validation, role checks, menu queries, server-side price validation, order placement, order ownership security, and administrative status transitions.

To run the automated test suite:
```bash
cd backend
npm test
```

### Actual Test Results
```
TAP version 13
# GET /api/health 200 - healthy
# Subtest: QuickBite Full-Stack Backend Test Suite
    ok 1 - 1. Health check returns 200 OK
    ok 2 - 2. User Login with valid credentials
    ok 3 - 3. User Login with invalid credentials returns 401
    ok 4 - 4. Admin Login works and returns admin role
    ok 5 - 5. Protected /api/auth/me returns current user info
    ok 6 - 6. Protected route without token returns 401
    ok 7 - 7. GET /api/foods returns seeded food list
    ok 8 - 8. GET /api/foods with category filter works
    ok 9 - 9. GET /api/foods/categories returns category counts
    ok 10 - 10. Order creation validates required fields and computes total on server
    ok 11 - 11. GET /api/orders/my-orders returns customer orders
    ok 12 - 12. User cannot view another user's order without permission (403 Forbidden)
    ok 13 - 13. Admin can update order status
    ok 14 - 14. Regular user cannot update order status via admin endpoint (403 Forbidden)
    1..14
ok 1 - QuickBite Full-Stack Backend Test Suite

1..1
# tests 15
# suites 0
# pass 15
# fail 0
# cancelled 0
# skipped 0
# todo 0
```
**Result:** **15 / 15 tests passed with 0 failures.**

### Frontend Production Build Test
```bash
cd frontend
npm run build
```
**Result:** Built cleanly in 5.08s with zero warnings or errors (`dist/index.html`, `dist/assets/index-*.js`, `dist/assets/index-*.css`).

---

## 11. Deployment Considerations

For production hosting, the following modern architecture is recommended:

1. **Frontend Hosting (Vercel / Netlify / Render Static):**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment variable: `VITE_API_URL=https://your-backend-api.onrender.com/api`
2. **Backend Hosting (Render / Railway / Fly.io / Heroku):**
   - Start command: `node server.js`
   - Environment variables: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL=https://your-frontend.vercel.app`, `NODE_ENV=production`
3. **Database (MongoDB Atlas):**
   - Create a free M0 cluster on MongoDB Atlas.
   - Configure Network Access (IP whitelist `0.0.0.0/0` or cloud provider static IPs).
   - Use connection string in `MONGODB_URI`.

*(Note: GitHub Pages alone cannot host the Node.js/Express server or MongoDB database).*

---

## 12. Security, Scalability & Feasibility

### Security Notes
- **Implemented:** `bcryptjs` password hashing, JWT Bearer auth, role-based admin checks (`adminMiddleware`), `express-validator` request validation, ownership enforcement on order detail lookup, and server-side checkout price recalculation.
- **Recommended Production Hardening:** Restrict the permissive CORS fallback (`return callback(null, true)`) in `backend/server.js` to the deployed frontend origin, reduce `express.json({ limit: '10mb' })` if large uploads aren't needed, declare `const server` (currently assigned implicitly in `server.js`), and add rate limiting (`express-rate-limit`) + `helmet`.

### Scalability & Feasibility
- **Feasibility:** High — complete MERN stack with seed data, admin fulfillment portal, and automated backend tests (`node --test`).
- **Scalability:** Stateless JWT auth and static Vite builds scale horizontally. Production growth would benefit from Redis caching for menu reads, MongoDB Atlas Search for text queries, WebSockets/SSE for real-time order updates, and cloud object storage for food photography.

---

## 13. Known Limitations & Future Enhancements

- **Payment Gateway:** Real payment gateways (e.g. Stripe, Razorpay) are not integrated in this internship assignment; payment is handled via Cash on Delivery and clearly labeled Demo Sandbox simulation.
- **SMS / Push Notifications:** Real-time push notifications are simulated via the in-app polling/refresh system and visual status stepper. Socket.io integration could be added in future versions for instant push updates.

---

## 14. Contribution Guidelines

1. Fork the repository and create a branch (`git checkout -b feature/your-feature`).
2. Never commit `.env` files, secrets, or real customer data.
3. Run `cd backend && npm test` (with MongoDB running) and `cd frontend && npm run build` before opening a PR.

---

## 15. License & Acknowledgements

Created for the **Cognetix Technology Full-Stack Developer Internship**.  
Authored by **Tejaswini Rakhunde** ([@Tejaswini-2006](https://github.com/Tejaswini-2006)).
All food photographs courtesy of [Unsplash](https://unsplash.com).
`package.json` declares `"license": "ISC"`; no standalone `LICENSE` file is currently present.
