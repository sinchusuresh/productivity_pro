# Peak Mind Canvas - Backend API

Backend server for Peak Mind Canvas productivity manager application built with Node.js, Express, and MongoDB.

## Features

- **User Authentication**: JWT-based authentication with role-based access control (User/Admin)
- **Task Management**: CRUD operations for tasks with status tracking
- **Expense Tracking**: Complete expense management with category-based tracking
- **Admin Dashboard**: Admin-only routes for user and system management
- **RESTful API**: Well-structured API endpoints

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/peak-mind-canvas
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

## Running the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile (Protected)

### Tasks
- `GET /api/tasks` - Get all tasks (Protected)
- `GET /api/tasks/:id` - Get single task (Protected)
- `POST /api/tasks` - Create new task (Protected)
- `PUT /api/tasks/:id` - Update task (Protected)
- `DELETE /api/tasks/:id` - Delete task (Protected)
- `GET /api/tasks/stats` - Get task statistics (Protected)

### Expenses
- `GET /api/expenses` - Get all expenses (Protected)
- `GET /api/expenses/:id` - Get single expense (Protected)
- `POST /api/expenses` - Create new expense (Protected)
- `PUT /api/expenses/:id` - Update expense (Protected)
- `DELETE /api/expenses/:id` - Delete expense (Protected)
- `GET /api/expenses/stats` - Get expense statistics (Protected)

### Admin
- `GET /api/admin/users` - Get all users (Admin only)
- `GET /api/admin/users/:id` - Get user by ID (Admin only)
- `PUT /api/admin/users/:id` - Update user (Admin only)
- `DELETE /api/admin/users/:id` - Delete user (Admin only)
- `GET /api/admin/stats` - Get dashboard statistics (Admin only)

## Data Models

### User
- name, email, password (hashed)
- role: 'user' or 'admin'
- timestamps

### Task
- title, description
- priority: 'low', 'medium', 'high'
- status: 'pending', 'in-progress', 'completed'
- dueDate, category
- user reference

### Expense
- title, amount
- category: 'food', 'transport', 'entertainment', etc.
- description, date
- paymentMethod: 'cash', 'card', 'upi', etc.
- user reference

## Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Project Structure

```
backend/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── taskController.js
│   ├── expenseController.js
│   └── adminController.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── models/
│   ├── User.js
│   ├── Task.js
│   └── Expense.js
├── routes/
│   ├── authRoutes.js
│   ├── taskRoutes.js
│   ├── expenseRoutes.js
│   └── adminRoutes.js
├── utils/
│   └── generateToken.js
├── .env
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control
- Protected routes middleware
- Input validation

## Dependencies

- express: Web framework
- mongoose: MongoDB ODM
- bcryptjs: Password hashing
- jsonwebtoken: JWT authentication
- dotenv: Environment variables
- cors: Cross-origin resource sharing
- express-validator: Input validation

