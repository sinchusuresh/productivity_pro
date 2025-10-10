# 🌐 Environment Variables Setup Guide

## For Vercel Deployment

Your frontend needs to know where your backend is deployed. Follow these steps:

---

## 📋 **Step 1: Get Your Render Backend URL**

1. Go to your Render dashboard
2. Find your backend service
3. Copy the URL (should look like):
   ```
   https://your-app-name.onrender.com
   ```

---

## 🔧 **Step 2: Add Environment Variable to Vercel**

### **Method 1: Vercel Dashboard (Recommended)**

1. Go to **Vercel Dashboard**: https://vercel.com/dashboard
2. Click on your **productivity_manager_frontend** project
3. Click **Settings** tab
4. Click **Environment Variables** in sidebar
5. Add new variable:
   - **Name:** `VITE_API_URL`
   - **Value:** `https://your-backend-url.onrender.com/api`
   - **Environments:** Check all (Production, Preview, Development)
6. Click **Save**

### **Method 2: Vercel CLI**

```bash
vercel env add VITE_API_URL
# Paste: https://your-backend-url.onrender.com/api
# Select: Production, Preview, Development
```

---

## 🚀 **Step 3: Redeploy Your Frontend**

After adding the environment variable:

### **Option A: Trigger Redeploy on Vercel Dashboard**
1. Go to **Deployments** tab
2. Click the three dots (...) on latest deployment
3. Click **Redeploy**

### **Option B: Push to GitHub (Auto-deploy)**
```bash
git add .
git commit -m "Configure environment variables for production"
git push origin main
```

Vercel will automatically redeploy with new environment variables.

---

## 🧪 **Step 4: Test the Connection**

1. Open your Vercel app: `https://your-app.vercel.app`
2. Open Browser Console (F12)
3. Look for this log message:
   ```
   🔗 API URL: https://your-backend-url.onrender.com/api
   ```
4. Try to login or register
5. If successful, frontend is connected to backend! ✅

---

## 🔐 **For Local Development**

Create `.env.development` file in `productivity_manager_frontend/`:

```env
VITE_API_URL=http://localhost:5000/api
```

This file is already in `.gitignore`, so it won't be committed.

---

## 📝 **Environment Variable Reference**

| Environment | VITE_API_URL Value | Usage |
|-------------|-------------------|-------|
| **Local Development** | `http://localhost:5000/api` | Testing locally |
| **Vercel Production** | `https://your-backend.onrender.com/api` | Live deployment |

---

## ⚠️ **Important Notes:**

1. **Always include `/api`** at the end of the URL
   - ✅ Correct: `https://your-backend.onrender.com/api`
   - ❌ Wrong: `https://your-backend.onrender.com`

2. **Use HTTPS for production** (Render provides this automatically)
   - ✅ Correct: `https://...`
   - ❌ Wrong: `http://...`

3. **No trailing slash**
   - ✅ Correct: `.../api`
   - ❌ Wrong: `.../api/`

4. **Redeploy after adding env vars** - Vercel needs to rebuild with new variables

---

## 🐛 **Troubleshooting**

### **Problem: CORS Errors**
**Solution:** Make sure your backend (Render) has CORS enabled for your Vercel domain:

In `backend/server.js`, CORS is already configured to allow all origins in development. For production, you might want to update it:

```javascript
app.use(cors({
  origin: ['https://your-app.vercel.app']
}));
```

### **Problem: 401 Unauthorized**
**Solution:** 
- Clear browser localStorage
- Re-login to get a new token
- Make sure backend is running on Render

### **Problem: Can't reach backend**
**Solution:**
- Verify Render backend is running (check Render dashboard)
- Check Render logs for errors
- Verify environment variable is set correctly in Vercel
- Make sure you redeployed after setting env var

### **Problem: Still using localhost**
**Solution:**
- Check browser console for "🔗 API URL:" log
- If it shows localhost, env var isn't set correctly
- Redeploy Vercel after setting the env var

---

## ✅ **Verification Checklist**

Before going live, verify:

- [ ] Backend deployed and running on Render
- [ ] Frontend deployed on Vercel
- [ ] Environment variable `VITE_API_URL` added to Vercel
- [ ] Frontend redeployed after adding env var
- [ ] Browser console shows correct API URL (not localhost)
- [ ] Can register a new user
- [ ] Can login successfully
- [ ] Dashboard loads with data
- [ ] Can create tasks and expenses
- [ ] Admin panel works (if admin user)

---

## 🎯 **Quick Setup Summary**

```bash
# 1. Update code (already done)
# api.ts now uses: import.meta.env.VITE_API_URL

# 2. Set on Vercel Dashboard
Variable: VITE_API_URL
Value: https://your-backend-url.onrender.com/api

# 3. Redeploy
git push origin main

# 4. Test
https://your-app.vercel.app
```

---

**Need help?** Check the console for the API URL log message to confirm it's using the correct backend URL!

