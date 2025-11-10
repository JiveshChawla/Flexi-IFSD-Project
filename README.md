# GO/Donation Management Website

A full-stack web application for managing donations and charitable giving.

## Project Structure

```
fullstack-auth-app/
├── backend/               # Node.js/Express backend
│   ├── config/           # Database configuration
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   └── utils/           # Helper functions
│
├── frontend/             # React/Vite frontend
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── pages/        # Page components
    │   ├── services/     # API services
    │   └── context/      # React context
    └── public/          # Static files
```

## Getting Started

### Prerequisites
- Node.js
- MongoDB
- npm or yarn

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a .env file with the following variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/donation-management
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Features
- User Authentication (Signup/Login)
- Donation Management
- Protected Routes
- User Roles (Donor/Admin)

## Technologies Used
- Frontend: React, Vite, Material-UI
- Backend: Node.js, Express, MongoDB
- Authentication: JWT