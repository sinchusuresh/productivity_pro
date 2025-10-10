# 🚀 Complete Setup Guide - Productivity Manager App

## ✅ What's Built - 100% Complete!

### Backend (Node.js + Express + MongoDB)
✅ User authentication with JWT  
✅ Role-based access (User/Admin)  
✅ Task management (CRUD + stats)  
✅ Expense tracking (CRUD + stats)  
✅ Admin dashboard with user management  
✅ All API endpoints tested and working  

### Frontend (React + TypeScript + Vite)
✅ Authentication pages (Login/Register)  
✅ Protected routes with role-based access  
✅ Dashboard with real-time data  
✅ Task manager (Create, Read, Update, Delete)  
✅ Expense tracker (Create, Read, Update, Delete)  
✅ Admin panel (User management)  
✅ Fully responsive UI with Tailwind CSS  

---

## 📦 Installation Steps

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

**Dependencies installed:**
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- express-validator

### 2. Install Frontend Dependencies

```bash
cd productivity_manager_frontend
npm install
npm install axios
```

**Important:** `axios` is the only additional dependency needed!

### 3. Setup MongoDB

**Option A: Local MongoDB**
```bash
# Make sure MongoDB is installed and running
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `backend/.env` with your connection string

### 4. Configure Backend Environment

Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/peak-mind-canvas
JWT_SECRET=your_super_secret_key_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

**Security Note:** Change `JWT_SECRET` to a random secure string in production!

---

## 🎯 Running the Application

### Terminal 1: Start Backend
```bash
cd backend
npm run dev
```
✅ Backend runs on: `http://localhost:5000`

### Terminal 2: Start Frontend
```bash
cd productivity_manager_frontend
npm run dev
```
✅ Frontend runs on: `http://localhost:5173` (or configured port)

---

## 👤 First Time Setup

### 1. Register Your First User
- Go to `http://localhost:5173/register`
- Create an account (will be a regular user)

### 2. Create Admin Account

**Method 1: Register via API**
```bash
# Using curl or Postman
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

**Method 2: Update in MongoDB**
```bash
# Connect to MongoDB
mongo peak-mind-canvas

# Update user role to admin
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

---

## 🧪 Testing the Application

### 1. Authentication
- ✅ Register a new account
- ✅ Login with credentials
- ✅ See your name in navigation
- ✅ Logout and login again

### 2. Dashboard
- ✅ View task statistics
- ✅ View expense statistics
- ✅ See charts and graphs
- ✅ View recent activity

### 3. Tasks
- ✅ Create a new task
- ✅ Edit existing task
- ✅ Delete a task
- ✅ Filter by status/priority
- ✅ Search tasks

### 4. Expenses
- ✅ Add new expense
- ✅ Edit expense
- ✅ Delete expense
- ✅ Filter by category/payment method
- ✅ See total expenses

### 5. Admin Panel (Admin only)
- ✅ View all users
- ✅ Change user roles
- ✅ Delete users
- ✅ View system statistics

---

## 🔌 API Endpoints Reference

### Authentication
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - Login user
GET    /api/auth/me          - Get current user (Protected)
```

### Tasks
```
GET    /api/tasks            - Get all tasks (Protected)
POST   /api/tasks            - Create task (Protected)
GET    /api/tasks/stats      - Get statistics (Protected)
GET    /api/tasks/:id        - Get single task (Protected)
PUT    /api/tasks/:id        - Update task (Protected)
DELETE /api/tasks/:id        - Delete task (Protected)
```

### Expenses
```
GET    /api/expenses         - Get all expenses (Protected)
POST   /api/expenses         - Create expense (Protected)
GET    /api/expenses/stats   - Get statistics (Protected)
GET    /api/expenses/:id     - Get single expense (Protected)
PUT    /api/expenses/:id     - Update expense (Protected)
DELETE /api/expenses/:id     - Delete expense (Protected)
```

### Admin (Admin Only)
```
GET    /api/admin/users      - Get all users
GET    /api/admin/users/:id  - Get user by ID
PUT    /api/admin/users/:id  - Update user
DELETE /api/admin/users/:id  - Delete user
GET    /api/admin/stats      - Get dashboard stats
```

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: MongooseServerSelectionError
```
**Solution:** Make sure MongoDB is running or check connection string

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change PORT in `backend/.env` or kill process using that port

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution:** Backend CORS is configured for all origins in development. Make sure backend is running.

### Cannot GET /api/...
**Solution:** Make sure backend server is running on port 5000

### 401 Unauthorized
**Solution:** Make sure you're logged in and token is valid

---

## 📁 Project Structure

```
P/
├── backend/
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── taskController.js     # Task logic
│   │   ├── expenseController.js  # Expense logic
│   │   └── adminController.js    # Admin logic
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   └── errorHandler.js       # Error handling
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Task.js               # Task schema
│   │   └── Expense.js            # Expense schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   ├── expenseRoutes.js
│   │   └── adminRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── productivity_manager_frontend/
    ├── src/
    │   ├── components/
    │   │   ├── dashboard/
    │   │   ├── layout/
    │   │   │   └── Navigation.tsx
    │   │   ├── ui/                # Shadcn components
    │   │   └── ProtectedRoute.tsx
    │   ├── context/
    │   │   └── AuthContext.tsx    # Auth state
    │   ├── pages/
    │   │   ├── Login.tsx
    │   │   ├── Register.tsx
    │   │   ├── Dashboard.tsx
    │   │   ├── Tasks.tsx
    │   │   ├── AddTask.tsx
    │   │   ├── Expenses.tsx
    │   │   ├── AddExpense.tsx
    │   │   └── Admin.tsx
    │   ├── services/
    │   │   ├── api.ts             # Axios instance
    │   │   ├── authService.ts
    │   │   ├── taskService.ts
    │   │   ├── expenseService.ts
    │   │   └── adminService.ts
    │   ├── App.tsx
    │   └── main.tsx
    └── package.json
```

---

## 🎨 Features Overview

### User Features
- ✅ Secure authentication
- ✅ Personal dashboard
- ✅ Task management with priorities
- ✅ Expense tracking with categories
- ✅ Statistics and analytics
- ✅ Charts and visualizations

### Admin Features
- ✅ User management
- ✅ Role assignment
- ✅ System-wide statistics
- ✅ User deletion with data cleanup

### Security Features
- ✅ Password hashing (bcrypt)
- ✅ JWT authentication
- ✅ Protected API routes
- ✅ Role-based authorization
- ✅ Token expiration

---

## 🚀 Production Deployment

### Backend Deployment (Render, Railway, etc.)
1. Create account on hosting platform
2. Connect GitHub repository
3. Set environment variables
4. Deploy

**Environment Variables for Production:**
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=super_secure_random_string_here
JWT_EXPIRE=7d
NODE_ENV=production
```

### Frontend Deployment (Vercel, Netlify)
1. Create account
2. Connect repository
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Update API URL in `src/services/api.ts` to your backend URL

---

## 📝 Notes

- **Default Port:** Backend runs on 5000, Frontend on 5173
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT tokens stored in localStorage
- **Password:** Minimum 6 characters required
- **Admin Access:** Only admins can access `/admin` route
- **Data Isolation:** Users can only see their own tasks/expenses

---

## 🎉 You're Ready!

Your full-stack productivity manager app is complete and ready to use!

**Quick Start:**
1. `cd backend && npm run dev` (Terminal 1)
2. `cd productivity_manager_frontend && npm run dev` (Terminal 2)
3. Go to `http://localhost:5173/register`
4. Create account and start managing tasks!

**Need help?** Check:
- `backend/README.md` - Backend documentation
- `backend/API_EXAMPLES.md` - API usage examples
- `backend/SETUP.md` - Detailed backend setup

---

**Built with:** Node.js, Express, MongoDB, React, TypeScript, Vite, Tailwind CSS, Shadcn UI

**License:** MIT

