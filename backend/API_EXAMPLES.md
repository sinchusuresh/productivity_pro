# API Examples & Testing

## Authentication Examples

### Register User
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

### Register Admin
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

### Login
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get Current User
```http
GET http://localhost:5000/api/auth/me
Authorization: Bearer <your_token>
```

---

## Task Examples

### Get All Tasks
```http
GET http://localhost:5000/api/tasks
Authorization: Bearer <your_token>
```

### Create Task
```http
POST http://localhost:5000/api/tasks
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive docs for the project",
  "priority": "high",
  "status": "pending",
  "dueDate": "2024-12-31",
  "category": "Work"
}
```

### Update Task
```http
PUT http://localhost:5000/api/tasks/<task_id>
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "status": "completed",
  "priority": "high"
}
```

### Delete Task
```http
DELETE http://localhost:5000/api/tasks/<task_id>
Authorization: Bearer <your_token>
```

### Get Task Statistics
```http
GET http://localhost:5000/api/tasks/stats
Authorization: Bearer <your_token>
```

**Response:**
```json
{
  "total": 10,
  "completed": 5,
  "pending": 3,
  "inProgress": 2
}
```

---

## Expense Examples

### Get All Expenses
```http
GET http://localhost:5000/api/expenses
Authorization: Bearer <your_token>
```

### Create Expense
```http
POST http://localhost:5000/api/expenses
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "title": "Grocery Shopping",
  "amount": 150.50,
  "category": "food",
  "description": "Weekly groceries",
  "date": "2024-01-15",
  "paymentMethod": "card"
}
```

### Update Expense
```http
PUT http://localhost:5000/api/expenses/<expense_id>
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "amount": 175.00,
  "category": "food"
}
```

### Delete Expense
```http
DELETE http://localhost:5000/api/expenses/<expense_id>
Authorization: Bearer <your_token>
```

### Get Expense Statistics
```http
GET http://localhost:5000/api/expenses/stats
Authorization: Bearer <your_token>
```

**Response:**
```json
{
  "totalExpenses": 25,
  "totalAmount": 5432.50,
  "categoryBreakdown": [
    {
      "_id": "food",
      "total": 1200.00,
      "count": 10
    },
    {
      "_id": "transport",
      "total": 800.00,
      "count": 8
    }
  ]
}
```

---

## Admin Examples (Requires Admin Role)

### Get All Users
```http
GET http://localhost:5000/api/admin/users
Authorization: Bearer <admin_token>
```

### Get User by ID
```http
GET http://localhost:5000/api/admin/users/<user_id>
Authorization: Bearer <admin_token>
```

### Update User
```http
PUT http://localhost:5000/api/admin/users/<user_id>
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Updated Name",
  "role": "admin"
}
```

### Delete User
```http
DELETE http://localhost:5000/api/admin/users/<user_id>
Authorization: Bearer <admin_token>
```

### Get Dashboard Statistics
```http
GET http://localhost:5000/api/admin/stats
Authorization: Bearer <admin_token>
```

**Response:**
```json
{
  "totalUsers": 50,
  "totalTasks": 234,
  "totalExpenses": 567,
  "totalExpenseAmount": 12345.67,
  "usersByRole": [
    {
      "_id": "user",
      "count": 45
    },
    {
      "_id": "admin",
      "count": 5
    }
  ]
}
```

---

## Data Validation

### Task Priorities
- `low`
- `medium`
- `high`

### Task Status
- `pending`
- `in-progress`
- `completed`

### Expense Categories
- `food`
- `transport`
- `entertainment`
- `utilities`
- `healthcare`
- `education`
- `shopping`
- `others`

### Payment Methods
- `cash`
- `card`
- `upi`
- `bank-transfer`
- `other`

### User Roles
- `user`
- `admin`

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid user data"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token"
}
```

### 403 Forbidden
```json
{
  "message": "Not authorized as admin"
}
```

### 404 Not Found
```json
{
  "message": "Task not found"
}
```

### 500 Server Error
```json
{
  "message": "Server error message"
}
```

---

## Testing with JavaScript (Fetch API)

```javascript
// Login
const login = async () => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: 'john@example.com',
      password: 'password123'
    })
  });
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data;
};

// Get Tasks
const getTasks = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:5000/api/tasks', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return await response.json();
};

// Create Task
const createTask = async (taskData) => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:5000/api/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(taskData)
  });
  return await response.json();
};
```

