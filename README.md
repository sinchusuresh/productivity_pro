# 🎯 Productivity Manager - Full Stack Application

A complete full-stack productivity management application with task tracking, expense management, and role-based admin controls.

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-green)
![Frontend](https://img.shields.io/badge/Frontend-React%20%7C%20TypeScript-blue)
![Database](https://img.shields.io/badge/Database-MongoDB-green)

## ✨ Features

### 🔐 Authentication & Authorization
- Secure JWT-based authentication
- Role-based access control (User/Admin)
- Protected routes on frontend and backend
- Password hashing with bcrypt

### 📊 Dashboard
- Real-time statistics and analytics
- Task completion tracking
- Expense analytics with category breakdown
- Interactive charts (Pie, Bar)
- Recent activity feeds

### ✅ Task Management
- Create, read, update, delete tasks
- Priority levels (Low, Medium, High)
- Status tracking (Pending, In Progress, Completed)
- Due dates and categories
- Advanced filtering and search

### 💰 Expense Tracking
- Complete expense management
- Multiple categories (Food, Transport, Entertainment, etc.)
- Payment method tracking (Cash, Card, UPI, Bank Transfer)
- Detailed statistics and breakdown
- Filter by category and payment method

### 👨‍💼 Admin Panel
- User management dashboard
- Role assignment (User/Admin)
- User deletion with data cleanup
- System-wide statistics
- View all users and activities

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone & Install
```bash
# Install all dependencies at once
npm run install-all

# Or manually:
cd backend && npm install
cd ../productivity_manager_frontend && npm install && npm install axios
```

### 2. Configure Backend
Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/peak-mind-canvas
JWT_SECRET=your_secure_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

### 3. Start Both Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd productivity_manager_frontend
npm run dev
```
App runs on `http://localhost:5173`

### 4. Create Your Account
1. Go to `http://localhost:5173/register`
2. Create your account
3. Start managing tasks and expenses!

## 📂 Project Structure

```
P/
├── backend/                      # Node.js + Express Backend
│   ├── config/                   # Database configuration
│   ├── controllers/              # Business logic
│   ├── middleware/               # Auth & error handling
│   ├── models/                   # MongoDB schemas
│   ├── routes/                   # API routes
│   ├── utils/                    # Helper functions
│   └── server.js                 # Entry point
│
├── productivity_manager_frontend/ # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/           # Reusable components
│   │   ├── context/              # React Context (Auth)
│   │   ├── pages/                # Page components
│   │   ├── services/             # API services
│   │   └── App.tsx               # Main app
│   └── package.json
│
├── COMPLETE_SETUP.md             # Detailed setup guide
├── INTEGRATION_GUIDE.md          # Integration details
└── README.md                     # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tasks (Protected)
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/stats` - Get task statistics
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Expenses (Protected)
- `GET /api/expenses` - Get all user expenses
- `POST /api/expenses` - Create new expense
- `GET /api/expenses/stats` - Get expense statistics
- `PUT /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense

### Admin (Admin Only)
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/stats` - Get system statistics

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (jsonwebtoken)
- **Security:** bcryptjs, CORS
- **Validation:** express-validator

### Frontend
- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI
- **HTTP Client:** Axios
- **Charts:** Recharts
- **Routing:** React Router v6
- **State:** React Context API

## 📸 Screenshots

### Dashboard
Real-time statistics, charts, and recent activity feeds

### Task Manager
Complete task management with filtering and search

### Expense Tracker
Track expenses with categories and payment methods

### Admin Panel
User management and system statistics

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token authentication
- Protected API routes with middleware
- Role-based authorization
- Input validation and sanitization
- CORS configuration
- Secure token storage (localStorage)

## 🎯 User Roles

### User Role
- Access to personal dashboard
- Manage own tasks
- Track own expenses
- View personal statistics

### Admin Role
- All user permissions
- Access to admin panel
- User management
- Role assignment
- System-wide statistics
- Delete users

## 📝 Creating an Admin User

**Method 1: Via API**
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

**Method 2: Via MongoDB**
```javascript
db.users.updateOne(
  { email: "user@example.com" },
  { $set: { role: "admin" } }
)
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Register new account
- [ ] Login with credentials
- [ ] Create a task
- [ ] Edit a task
- [ ] Delete a task
- [ ] Add an expense
- [ ] Edit an expense
- [ ] Delete an expense
- [ ] View dashboard statistics
- [ ] Filter tasks by status/priority
- [ ] Search tasks
- [ ] Filter expenses by category
- [ ] Logout and login again
- [ ] Access admin panel (if admin)
- [ ] Change user role (admin only)
- [ ] Delete user (admin only)

## 🐛 Troubleshooting

See [COMPLETE_SETUP.md](./COMPLETE_SETUP.md) for detailed troubleshooting guide.

**Common Issues:**
- MongoDB connection error → Ensure MongoDB is running
- Port in use → Change PORT in .env
- CORS error → Check backend is running
- 401 Unauthorized → Login again

## 📚 Documentation

- [COMPLETE_SETUP.md](./COMPLETE_SETUP.md) - Comprehensive setup guide
- [backend/README.md](./backend/README.md) - Backend documentation
- [backend/API_EXAMPLES.md](./backend/API_EXAMPLES.md) - API examples
- [backend/SETUP.md](./backend/SETUP.md) - Backend setup details

## 🚀 Deployment

### Backend (Render, Railway, Heroku)
1. Push to GitHub
2. Connect repository to hosting
3. Set environment variables
4. Deploy

### Frontend (Vercel, Netlify)
1. Connect repository
2. Build command: `npm run build`
3. Output directory: `dist`
4. Update API URL in code

## 🤝 Contributing

This is a complete, production-ready application. Feel free to:
- Fork the repository
- Add new features
- Improve UI/UX
- Fix bugs
- Enhance security

## 📄 License

MIT License - Feel free to use this project for learning or production!

## 👨‍💻 Developer

Built with ❤️ using modern web technologies

---

**Ready to boost your productivity?** Get started now! 🚀

For detailed setup instructions, see [COMPLETE_SETUP.md](./COMPLETE_SETUP.md)

