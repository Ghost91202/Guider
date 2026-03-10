# 🚀 Quick Start - Setup Admin User

## ⚠️ Prerequisites

### 1. Start MongoDB

MongoDB must be running for the application to work.

**Check if MongoDB is installed:**

```bash
mongod --version
```

**If not installed (macOS):**

```bash
brew install mongodb-community
```

**Start MongoDB:**

```bash
mongod
```

You should see: `[initandlisten] Listening on 127.0.0.1:27017`

---

## ✅ Setup Steps

### Step 1: Ensure Backend is Running

```bash
cd /Users/xom/Documents/Projects/Guider/server
npm run dev
```

You should see:

```
[nodemon] starting `node src/server.js`
MongoDB connected
```

### Step 2: Create Admin User

Call the seed endpoint (no authentication required):

**Using curl:**

```bash
curl -X POST http://localhost:5000/api/admin/seed
```

**OR using JavaScript (browser console):**

```javascript
fetch("http://localhost:5000/api/admin/seed", { method: "POST" })
  .then((r) => r.json())
  .then((d) => console.log(d));
```

**Expected response:**

```json
{
  "success": true,
  "message": "Admin user seeded successfully!",
  "credentials": {
    "email": "admin@guider.com",
    "phone": "9876543210",
    "password": "AdminGuider@2026",
    "role": "super_admin"
  }
}
```

### Step 3: Start Frontend

```bash
cd /Users/xom/Documents/Projects/Guider/client
npm start
```

### Step 4: Login to Admin Panel

1. Navigate to: `http://localhost:3000/admin/login`
2. Enter credentials:
   - Email: `admin@guider.com`
   - Password: `AdminGuider@2026`
3. Click "Login to Admin Panel"

---

## 🐛 Troubleshooting

### Problem: MongoDB connection error

- ✅ Run: `mongod` in a separate terminal
- ✅ Verify localhost:27017 is listening
- ✅ Check .env has correct MONGODB_URI

### Problem: Admin seed returns error

- ✅ Ensure MongoDB is running
- ✅ Ensure backend is running (npm run dev)
- ✅ Check browser console for network errors
- ✅ Try again - endpoint is idempotent (safe to call multiple times)

### Problem: "Invalid credentials" on admin login

- ✅ Call `/api/admin/seed` endpoint first
- ✅ Verify MongoDB has user data: `db.users.findOne({email: "admin@guider.com"})`
- ✅ Check password was seeded correctly

### Problem: Backend shows "Port 5000 is in use"

- ✅ Kill process: `lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9`
- ✅ Or allow it to use port 5001 (already handled)

---

## 📋 Quick Reference

| Component   | Command                    | URL                        |
| ----------- | -------------------------- | -------------------------- |
| MongoDB     | `mongod`                   | localhost:27017            |
| Backend     | `npm run dev` (in server/) | localhost:5000             |
| Frontend    | `npm start` (in client/)   | localhost:3000             |
| Admin Panel | Visit in browser           | localhost:3000/admin/login |

---

## 🎯 Current Status

After completing these steps, you should have:

- ✅ MongoDB running
- ✅ Backend running on port 5000 (or 5001)
- ✅ Frontend running on port 3000
- ✅ Single admin user created
- ✅ Admin login working

---

**Still stuck?** Check:

1. Is MongoDB running? → `mongod` in terminal
2. Is backend running? → `npm run dev` in `/server`
3. Is frontend running? → `npm start` in `/client`
4. Did you call seed endpoint? → `curl -X POST http://localhost:5000/api/admin/seed`
5. Check browser console for network errors → F12
