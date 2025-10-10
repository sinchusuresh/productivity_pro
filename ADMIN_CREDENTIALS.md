# 🔐 Admin Login Credentials

## Default Admin Account

After running the seed script, use these credentials to login:

```
Email:    admin@productivityapp.com
Password: Admin@123456
```

---

## 🚀 How to Create Admin Account

### Step 1: Make sure backend is set up
```bash
cd backend
npm install
```

### Step 2: Run the admin seeder
```bash
npm run seed:admin
```

### Step 3: Login
Go to: `http://localhost:5173/login`

Use the credentials above to login as admin.

---

## ✅ What Admin Can Do

Once logged in as admin, you can:
- Access `/admin` dashboard
- View all registered users
- Change user roles (user ↔ admin)
- Delete users
- View system-wide statistics (total users, tasks, expenses)
- Manage all users in the system

---

## 🔄 Changing Admin Password

### Option 1: Modify seedAdmin.js
Edit `backend/seedAdmin.js` and change:
```javascript
const ADMIN_CREDENTIALS = {
  name: 'Admin User',
  email: 'admin@productivityapp.com',
  password: 'YOUR_NEW_PASSWORD',  // Change this
  role: 'admin'
};
```

Then run `npm run seed:admin` again.

### Option 2: Create Multiple Admins
You can modify the seed script to create multiple admin accounts if needed.

---

## ⚠️ Important Notes

1. **First Time Setup**: Run `npm run seed:admin` once before giving the app to your client
2. **Security**: Change the default password in production environments
3. **Role-Based Access**: Only admin role can access `/admin` route
4. **Regular Users**: Regular users register at `/register` and get "user" role by default

---

## 📝 For Your Client

**Login URL:** `http://your-domain.com/login`

**Admin Credentials:**
- Email: `admin@productivityapp.com`
- Password: `Admin@123456`

**Note:** Change password after first login (feature can be added if needed)

---

## 🛡️ Security Best Practices

For production deployment:
1. Change the default admin password
2. Use strong, unique passwords
3. Consider adding password change on first login
4. Enable two-factor authentication (can be added)
5. Use environment variables for admin credentials

---

**Created:** $(date)
**Project:** Productivity Manager App
**Role:** Admin Access

