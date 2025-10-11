# 🚀 Render Backend Deployment Guide

## ✅ MongoDB Connection Status

Your backend is **already configured correctly** to use environment variables for MongoDB connection!

**File:** `backend/config/database.js`
- ✅ Uses `process.env.MONGODB_URI`
- ✅ Modern Mongoose syntax (no deprecated options)
- ✅ Proper error handling with exit on failure
- ✅ Enhanced logging for debugging

---

## 📋 Environment Variables for Render

When deploying to Render, you need to set these environment variables:

### **Required Variables:**

| Variable | Value | Description |
|----------|-------|-------------|
| `MONGODB_URI` | Your MongoDB Atlas connection string | Database connection |
| `JWT_SECRET` | Random secure string | JWT token encryption |
| `JWT_EXPIRE` | `7d` | Token expiration time |
| `NODE_ENV` | `production` | Environment mode |
| `PORT` | `5000` (optional) | Render auto-assigns if not set |

---

## 🔧 Step-by-Step Render Setup

### **Step 1: Create MongoDB Atlas Database**

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign in / Create account (free)
3. Create a **free cluster** (M0)
4. Click **"Connect"**
5. Choose **"Connect your application"**
6. Copy the connection string:
   ```
   mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/productivity_manager
   ```
7. Replace `<password>` with your actual password
8. Replace database name if needed

**Important:** Whitelist IP `0.0.0.0/0` to allow Render to connect:
- Go to **Network Access** → **Add IP Address** → **Allow Access from Anywhere**

---

### **Step 2: Deploy to Render**

1. **Go to Render Dashboard:** https://dashboard.render.com/
2. Click **"New +"** → **"Web Service"**
3. Connect your **GitHub repository:** `Reena-coderrr/productivity_manager`
4. Configure:

**Basic Settings:**
```
Name: productivity-manager-backend
Region: Pick closest to you
Branch: main
Root Directory: backend
Runtime: Node
```

**Build Command:**
```bash
npm install
```

**Start Command:**
```bash
npm start
```

**Instance Type:**
```
Free (or paid if needed)
```

---

### **Step 3: Add Environment Variables in Render**

In the **Environment** section, add:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/productivity_manager

JWT_SECRET=610eed806eb616789ab4de67d4d2593c697628bf8a42522a55294f95bf56e1f3f755e6dad5f1180c69e07330bcf0d47d4861e263ab5f24ddd679aab77aa0da83

JWT_EXPIRE=7d

NODE_ENV=production
```

**⚠️ Replace:**
- MongoDB URI with your actual Atlas connection string
- Keep the JWT_SECRET or generate a new one

---

### **Step 4: Deploy & Verify**

1. Click **"Create Web Service"**
2. Render will auto-deploy from your GitHub repo
3. Wait for deployment (2-5 minutes)
4. Check logs for:
   ```
   ✅ MongoDB connected successfully
   📍 Database Host: cluster0.xxxxx.mongodb.net
   📊 Database Name: productivity_manager
   Server running in production mode on port 5000
   ```

---

## 🧪 Test Your Deployed Backend

### **Get Your Render URL:**
After deployment, you'll get a URL like:
```
https://productivity-manager-backend-xxxx.onrender.com
```

### **Test API Endpoints:**

**1. Test Health Check:**
```bash
curl https://your-render-url.onrender.com/
```

**Expected Response:**
```json
{"message": "Peak Mind Canvas API"}
```

**2. Test Registration:**
```bash
curl -X POST https://your-render-url.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123456"
  }'
```

**Expected Response:**
```json
{
  "_id": "...",
  "name": "Test User",
  "email": "test@example.com",
  "role": "user",
  "token": "eyJhbGciOiJIUz..."
}
```

---

## 🔄 Auto-Deploy Setup

Render automatically deploys when you push to GitHub!

**Workflow:**
```
1. Make changes locally
2. git add .
3. git commit -m "Update backend"
4. git push origin main
5. Render auto-deploys ✅
```

---

## 🎯 Seed Admin User on Render

After deploying, seed the admin user:

### **Option 1: Use Render Shell (Recommended)**
1. Go to Render Dashboard → Your Service
2. Click **"Shell"** tab
3. Run:
   ```bash
   npm run seed:admin
   ```

### **Option 2: Add to Start Command**
Update Start Command in Render to:
```bash
npm run seed:admin && npm start
```

This will seed admin on every deployment (safe - checks if exists).

---

## 🌐 Connect Frontend to Backend

After backend is deployed:

1. Copy your Render URL:
   ```
   https://your-backend.onrender.com
   ```

2. Add to **Vercel Environment Variables:**
   ```
   VITE_API_URL=https://your-backend.onrender.com/api
   ```
   ⚠️ Don't forget `/api` at the end!

3. Redeploy Vercel

---

## 🐛 Troubleshooting

### **Problem: MongoDB Connection Failed**
**Solutions:**
- Check MongoDB Atlas connection string is correct
- Verify password doesn't have special characters (URL encode if needed)
- Ensure IP whitelist includes `0.0.0.0/0`
- Check MongoDB Atlas cluster is running

### **Problem: JWT Error**
**Solution:**
- Make sure `JWT_SECRET` is set in Render environment variables
- Use a long random string (not the default)

### **Problem: CORS Error**
**Solution:**
Backend already has CORS enabled for all origins. If issues persist:
```javascript
// In server.js
app.use(cors({
  origin: ['https://your-vercel-app.vercel.app'],
  credentials: true
}));
```

### **Problem: Service Shows "Deploy Failed"**
**Solutions:**
- Check Render logs for errors
- Verify `package.json` has correct scripts
- Ensure `backend` folder has all files
- Check if `node_modules` is in `.gitignore` (should be)

---

## 📊 Monitor Your Deployment

### **Render Dashboard:**
- **Logs:** Real-time server logs
- **Metrics:** CPU, Memory usage
- **Events:** Deployment history

### **Check MongoDB Atlas:**
- **Collections:** See users, tasks, expenses
- **Monitoring:** Database metrics
- **Network Access:** Verify IP whitelist

---

## ✅ Deployment Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Connection string copied
- [ ] IP whitelist set to `0.0.0.0/0`
- [ ] Render service created
- [ ] Environment variables added (MONGODB_URI, JWT_SECRET, JWT_EXPIRE)
- [ ] Backend deployed successfully
- [ ] Logs show "MongoDB connected successfully"
- [ ] Health check endpoint works
- [ ] Admin user seeded
- [ ] Frontend VITE_API_URL updated with Render URL
- [ ] Frontend can connect to backend

---

## 🎉 Success Indicators

When everything is working:
- ✅ Render shows "Live" status
- ✅ Logs show MongoDB connection
- ✅ API endpoint returns data
- ✅ Frontend can register/login
- ✅ Dashboard loads with data

---

**Your backend is now production-ready!** 🚀

**Render URL Format:**
```
https://your-service-name.onrender.com
```

**Important:** Free tier may sleep after inactivity. First request might take 30-60 seconds.

