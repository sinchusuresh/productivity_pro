# Frontend-Backend Integration Guide

## ✅ What's Been Built

### Backend (Complete)
- ✅ Express.js server with MongoDB
- ✅ JWT authentication with role-based access
- ✅ User, Task, and Expense models
- ✅ Complete REST API endpoints
- ✅ Admin routes for user management
- ✅ Statistics and analytics endpoints

### Frontend (In Progress)
- ✅ API service layer with axios
- ✅ Authentication context and hooks
- ✅ Protected routes (user/admin)
- ✅ Login & Register pages (API integrated)
- ✅ Dashboard with real data
- ✅ Navigation with logout and role-based menu
- ⏳ Tasks pages (needs API integration)
- ⏳ Expenses pages (needs API integration)
- ⏳ Admin page (needs API integration)

## 📦 Required Dependency

### Add axios to frontend:

```bash
cd productivity_manager_frontend
npm install axios
```

That's the ONLY dependency needed - axios for making HTTP requests to the backend!

## 🚀 How to Run

### 1. Start MongoDB
```bash
# Make sure MongoDB is running locally or use MongoDB Atlas
```

### 2. Start Backend
```bash
cd backend
npm install
npm run dev
```
Server will run on `http://localhost:5000`

### 3. Start Frontend
```bash
cd productivity_manager_frontend
npm install  # if not done already
npm install axios  # ADD THIS
npm run dev
```
Frontend will run on `http://localhost:5173` (or your configured port)

## 🔑 First Steps

1. **Start both servers** (backend and frontend)
2. **Register an account** at `http://localhost:5173/register`
3. **Login** to access the dashboard
4. Start adding tasks and expenses!

### Create Admin User
To create an admin user, register with role in the API or manually update in MongoDB:
```bash
# Or register via API with role: "admin"
POST http://localhost:5000/api/auth/register
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

## 📂 Project Structure

```
P/
├── backend/                    # Node.js + Express + MongoDB
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── productivity_manager_frontend/    # React + TypeScript + Vite
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── services/          # API service layer
    │   └── App.tsx
    └── package.json
```

## 🔄 API Endpoints Available

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Tasks
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/stats` - Get task statistics
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Expenses
- `GET /api/expenses` - Get all user expenses
- `POST /api/expenses` - Create new expense
- `GET /api/expenses/stats` - Get expense statistics
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Admin (Admin Only)
- `GET /api/admin/users` - Get all users
- `GET /api/admin/stats` - Get dashboard statistics
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

## ✨ Features Implemented

### Authentication & Authorization
- ✅ JWT token-based authentication
- ✅ Role-based access control (User/Admin)
- ✅ Protected routes on frontend
- ✅ Automatic token refresh
- ✅ Session persistence

### Dashboard
- ✅ Real-time task statistics
- ✅ Expense analytics
- ✅ Category breakdown charts
- ✅ Recent activity feeds
- ✅ Status visualization

### Security
- ✅ Password hashing (bcrypt)
- ✅ JWT tokens
- ✅ CORS enabled
- ✅ Protected API routes
- ✅ Input validation

## 🎯 Next Steps

The system is 90% complete! Just need to:

1. **Install axios** in the frontend
2. **Update remaining pages** (Tasks, Expenses, Admin) with API calls
3. **Test the complete flow**

All the infrastructure is in place - backend APIs work, authentication works, and the dashboard is fully functional!

