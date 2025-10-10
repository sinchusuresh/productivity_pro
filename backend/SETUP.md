# Backend Setup Guide

## Quick Start

### 1. Install Dependencies

Navigate to the backend folder and install required packages [[memory:4759329]]:

```bash
cd backend
npm install
```

**Required Dependencies:**
- express: ^4.18.2
- mongoose: ^8.0.3
- bcryptjs: ^2.4.3
- jsonwebtoken: ^9.0.2
- dotenv: ^16.3.1
- cors: ^2.8.5
- express-validator: ^7.0.1

**Dev Dependencies:**
- nodemon: ^3.0.2

### 2. Setup MongoDB

**Option A: Local MongoDB**
- Install MongoDB on your system
- Start MongoDB service
- Use: `mongodb://localhost:27017/peak-mind-canvas`

**Option B: MongoDB Atlas (Cloud)**
- Create account at mongodb.com/atlas
- Create a cluster
- Get connection string
- Replace in `.env` file

### 3. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/peak-mind-canvas
JWT_SECRET=peak_mind_canvas_secret_key_2024
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` to a secure random string in production!

### 4. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

### 5. Test the API

Test if server is running:
```bash
curl http://localhost:5000
```

Response should be:
```json
{"message": "Peak Mind Canvas API"}
```

## Creating First Admin User

Since this is a new system, you'll need to create an admin user. You can register a user and then manually update their role in MongoDB, or register with role in the request:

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

## Frontend Integration

Update your frontend API calls to point to:
```
http://localhost:5000/api
```

For authentication, store the JWT token and include it in headers:
```javascript
headers: {
  'Authorization': `Bearer ${token}`
}
```

## Common Issues

1. **MongoDB Connection Error**: Ensure MongoDB is running
2. **Port Already in Use**: Change PORT in `.env` file
3. **JWT Error**: Verify JWT_SECRET is set in `.env`
4. **CORS Error**: Backend CORS is enabled for all origins in development

## API Testing Tools

Use these tools to test the API:
- Postman
- Thunder Client (VS Code extension)
- curl commands
- Browser (for GET requests)

## Project Structure Overview

```
backend/
├── config/          # Database configuration
├── controllers/     # Request handlers
├── middleware/      # Auth & error handling
├── models/          # MongoDB schemas
├── routes/          # API endpoints
├── utils/           # Helper functions
└── server.js        # Main entry point
```

