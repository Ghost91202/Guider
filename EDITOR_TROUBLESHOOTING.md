# Code Editor - Quick Troubleshooting

## 🔴 Editor Not Working? Follow These Steps

### Step 1: Verify Backend is Running

```bash
# In another terminal, check if backend is running:
curl http://localhost:5000/api/health

# Should respond with:
# {"status":"ok","server":"running","timestamp":"...","uptime":...}
```

### Step 2: Check Problems are Loading

```bash
# Test API directly:
curl "http://localhost:5000/api/coding-practice/problems?limit=5"

# Should return JSON with 'problems' array with at least 8 items
```

### Step 3: Hard Refresh Frontend

- **Chrome/Firefox**: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- **Safari**: `Cmd + Option + R`

### Step 4: Check Browser Console

1. Open DevTools: `F12` or `Ctrl + Shift + I`
2. Go to "Console" tab
3. Look for red errors
4. Screenshot and share the error message

### Step 5: Check Network Requests

1. DevTools → Network tab
2. Refresh page
3. Look for requests to `/api/coding-practice/problems`
4. Check the response:
   - Status should be `200`
   - Response should have `problems` array
   - Each problem should have `_id`, `title`, `difficulty`, `category`

---

## 🛠️ Common Issues & Fixes

### Issue: "Cannot read property 'title' of undefined"

**Cause**: Problem not loaded
**Fix**:

1. Ensure problems are seeded: `node server/seed-test-problems.js`
2. Backend must return problems first
3. Frontend auto-selects first problem

### Issue: Editor textarea is blank/unresponsive

**Cause**: CSS not loaded or state not initialized
**Fix**:

1. Hard refresh (Ctrl+Shift+R)
2. Check that all CSS files exist:
   - `/components/CodingPractice/CodingEditor.css` ✅
   - `/pages/CodingPractice/CodingPractice.css` ✅
3. Verify CSS is imported in component

### Issue: Run/Submit buttons don't work

**Cause**: Missing authentication or API error
**Fix**:

1. Login first
2. Check token exists: `localStorage.getItem('token')`
3. Check API response in Network tab
4. Look for error details in console

### Issue: Test results don't display

**Cause**: API not executing code or bad response format
**Fix**:

1. Verify code is syntactically correct
2. Check CodeExecutionService.js is running
3. Look for compilation errors in console
4. Try simpler code first (e.g., `return 1;`)

---

## ✅ Complete Verification Checklist

- [ ] MongoDB running and seeded with problems
- [ ] Backend server running on port 5000
- [ ] Frontend running on port 3000
- [ ] User is logged in
- [ ] Token exists in localStorage
- [ ] API endpoint returns problems (`GET /api/coding-practice/problems`)
- [ ] Single problem loads (`GET /api/coding-practice/problems/:id`)
- [ ] Browser console has no errors
- [ ] CSS files are loaded (check Network tab)
- [ ] Problem description displays
- [ ] Code editor textarea is visible
- [ ] Language selector shows 6 options
- [ ] Run/Submit buttons are clickable

---

## 🚀 Minimal Test

Copy this code to test the editor:

**JavaScript:**

```javascript
function solution(n) {
  return n * 2;
}
```

**Python:**

```python
def solution(n):
    return n * 2
```

Get simple output first, then try complex solutions.

---

## 🔍 Debug Mode

Add this to console to see full state:

```javascript
// Check component state (in browser console)
localStorage.getItem("token"); // Should exist
localStorage.getItem("user"); // Should exist
document.querySelector(".editor-container"); // Should exist
document.querySelector(".code-textarea"); // Should be visible
```

---

## 📝 Database Check

```bash
# In terminal, connect to MongoDB:
mongosh

# Switch to guider database:
use guider

# Check problems collection:
db.codingproblems.find().count()
# Should show: 8 (or more if seeded)

db.codingproblems.findOne()
# Should show first problem with all fields

# Check if collection exists:
show collections
# Should include "codingproblems"
```

---

## 🎯 Quick Restart Sequence

If nothing works, try this complete restart:

```bash
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Seeding (new terminal)
cd server
node seed-test-problems.js
# Wait for success message

# Terminal 3: Frontend (new terminal)
cd client
npm start

# Browser: Navigate to
http://localhost:3000/learning-dashboard/practice
```

Wait 5-10 seconds for things to load, then test.

---

## 📊 Performance Check

The editor should:

- Load in < 2 seconds
- Handle 1000+ character code
- Execute code in < 1 second
- Support syntax highlighting
- Allow resize of panels

If slow, check:

1. Network tab for slow requests
2. JavaScript performance (DevTools → Performance)
3. Component rendering (React DevTools)
4. Database query performance (MongoDB logs)

---

## 🆘 Still Not Working?

1. **Screenshot**: Take screenshot of error
2. **Browser console**: Copy full error message
3. **Network tab**: Screenshot failed request
4. **Check files**: Verify all files exist:
   ```bash
   ls -la client/src/components/CodingPractice/
   ls -la server/models/CodingProblem.js
   ls -la server/routes/codingPractice.js
   ```

### Contact Support With:

- OS (Windows/Mac/Linux)
- Node version: `node --version`
- npm version: `npm --version`
- Error message (screenshot)
- Network response (screenshot)

---

**Last Updated**: March 9, 2026
**Version**: 1.0
