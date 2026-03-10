# 🚀 IMMEDIATE ACTION PLAN - Get Coding Editor Working

Follow these steps in order. **Total time: 5 minutes**

---

## ⚡ SUPER QUICK START (Copy & Paste)

### Terminal 1 - Seed & Backend

```bash
cd /Users/xom/Documents/Projects/Guider/server
node seed-test-problems.js
npm run dev
```

### Terminal 2 - Frontend

```bash
cd /Users/xom/Documents/Projects/Guider/client
npm start
```

### Browser

```
Go to: http://localhost:3000/learning-dashboard/practice
```

Done! You should see **8 test problems** 🎉

---

## ✅ Validation Checklist

| Step | Command                      | Expected Result         |
| ---- | ---------------------------- | ----------------------- |
| 1    | `node seed-test-problems.js` | ✅ Seeded 8 problems    |
| 2    | `npm run dev` (server)       | ✅ Server on port 5000  |
| 3    | `npm start` (client)         | ✅ Opens browser @ 3000 |
| 4    | Navigate to dashboard        | ✅ 8 problems visible   |
| 5    | Select a problem             | ✅ Editor loads         |
| 6    | Type code                    | ✅ Code appears         |
| 7    | Click Run                    | ✅ Tests execute        |

---

## 🔍 Debug Commands

If something doesn't work:

```bash
# Check MongoDB
mongosh
use guider
db.codingproblems.countDocuments()  # Should be 8+

# Check backend API
curl http://localhost:5000/api/coding-practice/problems

# Check if ports are free
lsof -i :5000
lsof -i :3000

# Check Node version
node --version  # Should be v14+

# Check npm version
npm --version   # Should be v6+
```

---

## 📋 What Should Happen

### Step 1: Seeding (should take 5-10 seconds)

```
Connected to MongoDB
Cleared existing problems
✅ Seeded 8 test problems

Problems by difficulty:
  Easy: 6
  Medium: 2

Problems by category:
  Arrays: 3
  Linked Lists: 2
  ...
```

### Step 2: Backend Startup (should take 3-5 seconds)

```
Server running on port 5000
MongoDB connected
Express app initialized
Routes loaded
```

### Step 3: Frontend Startup (should take 10-15 seconds)

```
Compiled successfully!
Local: http://localhost:3000
On Your Network: http://[IP]:3000

You can now view frontend in the browser.
```

### Step 4: Browser Display

You should see:

- "Advanced Coding Practice" header
- 4 tabs: Problems, Code Editor, Progress, Leaderboard
- Left sidebar with problem list
- 8 problem cards showing

---

## 🎯 First Test Problem to Try

**"Two Sum"** (Easy)

- Click it from the list
- You'll see the description
- It's a classic problem
- Perfect for testing

---

## 💡 Common Issues & Quick Fixes

### Problem: "MongoDB connection error"

```bash
# Fix: Start MongoDB
mongod

# Or check if already running
mongosh  # if this works, MongoDB is running
```

### Problem: "Port 5000 already in use"

```bash
# Fix: Kill the process using port 5000
lsof -i :5000
kill -9 [PID]

# Then start backend again
npm run dev
```

### Problem: "Port 3000 already in use"

```bash
# Fix: Kill the process using port 3000
lsof -i :3000
kill -9 [PID]

# Then start frontend again
npm start
```

### Problem: "No problems showing in list"

```bash
# Fix: Re-seed
node server/seed-test-problems.js

# Check it worked
mongosh
use guider
db.codingproblems.find().count()  # Should be 8+
```

### Problem: "Editor not working/loading"

```bash
# Fix: Hard refresh browser
Windows/Linux: Ctrl + Shift + R
Mac: Cmd + Shift + R

# Or clear cache
rm -rf client/node_modules/.cache

# Restart frontend
npm start
```

### Problem: "Can't type in editor"

```bash
# Fix: Check if no errors in console
F12 → Console tab → any red errors?

# Try a different problem
Click "Reverse String" instead

# Refresh the page completely
Ctrl + F5
```

---

## 📊 Real-Time Monitoring

While running, in a **3rd terminal**:

```bash
# Watch API calls
curl http://localhost:5000/api/coding-practice/problems | jq '.problems | length'

# Watch database
mongosh
use guider
db.codingproblems.find().pretty()

# Watch processes
watch -n 1 "ps aux | grep -E 'node|npm'"
```

---

## 🆘 Emergency Reset

If nothing works:

```bash
# Kill everything
pkill -f "npm start"
pkill -f "npm run dev"
pkill -f "node"

# Wait 2 seconds
sleep 2

# Start fresh
cd /Users/xom/Documents/Projects/Guider
./setup-and-test.sh
```

---

## ✨ After Getting It Working

### Next Tests to Try:

1. **"Reverse String"** - Good for learning swap logic
2. **"Valid Parentheses"** - Tests stack usage
3. **"Maximum Subarray"** - Medium difficulty, dynamic programming
4. **"Binary Search"** - Tests optimization

### Features to Test:

- [ ] Change language in editor (JavaScript → Python)
- [ ] Click "Run Code" on different problems
- [ ] Click "Submit" solution
- [ ] View progress dashboard
- [ ] Check leaderboard
- [ ] Filter by difficulty
- [ ] Search by problem title

---

## 📞 Need Help?

Check these files (in order):

1. `EDITOR_TROUBLESHOOTING.md` - Individual debugging steps
2. `CODING_PRACTICE_TESTING_GUIDE.md` - Complete testing guide
3. `FIXES_AND_STATUS.md` - What was fixed
4. Browser Console (F12) - Error messages
5. Network Tab (F12) - API responses

---

## 🎉 Success Indicators

You'll know it's working when:

✅ Problems load instantly
✅ Can select a problem
✅ Description appears
✅ Code editor has 6 language options
✅ Can type code freely
✅ Run button executes code
✅ See test results appear
✅ Submit works without errors

---

## 🚀 Ready? Let's Go!

```bash
# Copy this entire block and paste in terminal:

cd /Users/xom/Documents/Projects/Guider/server && \
node seed-test-problems.js && \
echo "✅ Seeding done! Now run in separate terminal:" && \
echo "$ npm run dev" && \
echo "" && \
echo "Then in another terminal:" && \
echo "$ cd ../client && npm start"
```

---

**Estimated time to working code editor: 5 minutes** ⏱️

**Status**: 🟢 READY

**Start now!** 🎯

---

_Last updated: March 9, 2026_
_Version: 1.0 - Quick Start Edition_
