# 🏠 HouseHunt — Modern Full-Stack MERN House Rental Platform

A full-stack MERN application (MongoDB, Express.js, React.js, Node.js) for exploring, listing, and booking rental houses and luxury apartments with verified moderation, direct landlord communication, and rich multi-criteria search and filtering.

---

## 🌟 Key Features

- **22+ Realistic Seeded Properties**: Complete with verified Unsplash photography, multiple images, bedroom/bathroom counts, square footage, furnishing status, amenities, pricing, and landlord profiles across major cities (New York, Miami, Los Angeles, Austin, Seattle, Chicago, Boston, Denver, etc.).
- **Rich Multi-Criteria Search & Filter**: Search by keyword, city, property type (Apartment, House, Villa, Studio, Condo, Room), furnishing status (Furnished, Semi-Furnished, Unfurnished), price range, bedrooms, bathrooms, and sort by price, newest, or rating.
- **Interactive Booking & Visit Scheduling**: Direct move-in date picker, lease duration selector, deposit calculator, and message form.
- **Landlord & Tenant Dashboard**:
  - Track booking requests and their approval statuses.
  - Approve or reject incoming tenant applications.
  - Manage listed properties.
  - Bookmark and save favorite houses with real-time sync.
- **Administrative Moderation Panel**:
  - Live platform statistics (Total Users, Total Properties, Pending Approvals, Total Bookings).
  - Moderation queue to approve or reject newly submitted listings.
  - User account management (Activate/Suspend accounts).
- **Responsive & High-End Design System**: Built with Google Fonts (Plus Jakarta Sans & Inter), Bootstrap 5, Bootstrap Icons, custom glassmorphic headers, card hover micro-animations, and fluid responsive layouts.

---

## 🔑 Pre-Configured Demo Accounts

| Role | Email | Password | Permissions |
|------|-------|----------|-------------|
| **👑 Admin** | `admin@househunt.com` | `admin123` | Full administrative & moderation access |
| **🏠 Landlord** | `landlord@househunt.com` | `landlord123` | List houses, manage listings, accept bookings |
| **🔑 Tenant** | `tenant@househunt.com` | `tenant123` | Browse, filter, save favorites, request bookings |

*(You can also use the 1-click quick login buttons on the Login page!)*

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js** (v18 or higher recommended)
- **MongoDB** running locally on port 27017 or a MongoDB Atlas URI

### 2. Backend Setup & Database Seeding

```bash
cd backend

# Install dependencies (if not already installed)
npm install

# Seed 22+ realistic houses and demo users into MongoDB
npm run seed
# or: node seed.js

# Start backend server
npm run dev
# or: npm start
```
*The backend API will run on `http://localhost:5000` (Health check: `http://localhost:5000/api/health`).*

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies (if not already installed)
npm install

# Start React development server
npm start
```
*The web app will open automatically at `http://localhost:3000` in your browser.*

---

## 📡 API Overview

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register new tenant or landlord account |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT token |
| `GET` | `/api/auth/me` | Private | Retrieve authenticated user profile |
| `GET` | `/api/properties` | Public | Search, filter, sort & paginate approved properties |
| `GET` | `/api/properties/featured` | Public | Fetch featured top-rated rental houses |
| `GET` | `/api/properties/similar/:id` | Public | Fetch similar recommendations by city & type |
| `GET` | `/api/properties/:id` | Public | Get detailed property specifications & landlord info |
| `POST` | `/api/properties` | Private | Submit new property listing (enters review queue) |
| `PUT` | `/api/properties/:id` | Owner/Admin | Edit property details |
| `DELETE` | `/api/properties/:id` | Owner/Admin | Permanently delete a listing |
| `GET` | `/api/properties/mine/list` | Private | Fetch properties owned by logged-in user |
| `POST` | `/api/bookings` | Private | Submit a lease booking / visit request |
| `GET` | `/api/bookings/mine` | Private | Fetch booking requests made by tenant |
| `GET` | `/api/bookings/received` | Private | Fetch booking requests received on owner's properties |
| `PUT` | `/api/bookings/:id/status` | Owner/Tenant | Accept, reject, or cancel a booking |
| `GET` | `/api/admin/stats` | Admin | View platform analytics and counts |
| `GET` | `/api/admin/properties/pending` | Admin | Fetch pending property submissions |
| `PUT` | `/api/admin/properties/:id/review` | Admin | Approve or reject property listing |
| `GET` | `/api/admin/users` | Admin | List all registered users |
| `PUT` | `/api/admin/users/:id/toggle-active` | Admin | Activate or suspend user access |

---

## 📁 Project Structure

```
househunt/
├── backend/
│   ├── config/db.js             # MongoDB connection configuration
│   ├── controllers/             # auth, property, booking, admin controllers
│   ├── middleware/              # auth guard (JWT), error handler
│   ├── models/                  # User, Property, Booking Mongoose models
│   ├── routes/                  # Express REST routes
│   ├── seed.js                  # 22+ properties & demo accounts seeder
│   ├── server.js                # Express app entry point
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/index.html        # HTML root with fonts & icon stylesheets
    └── src/
        ├── components/          # Navbar, PropertyCard, Footer, ProtectedRoute
        ├── context/             # AuthContext (JWT authentication & state)
        ├── pages/               # Home, Properties, PropertyDetail, About, Contact,
        │                        # Login, Register, AddProperty, Dashboard, AdminPanel
        ├── services/            # Axios API client with auth interceptor
        ├── index.css            # Complete design system & responsive styling
        ├── App.js               # Application routing
        └── index.js             # React DOM entry point
```
