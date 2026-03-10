# Profile Update Fix - Complete Testing Guide

## 🔧 What Was Fixed

### **The ROOT CAUSE**

The backend was missing the `multer` middleware needed to parse multipart/form-data when files are uploaded. This meant:

- FormData from frontend arrived but wasn't parsed
- `req.body` was empty
- Profile fields were never saved to database
- Arrays always reset to `[]`

### **The Solution**

1. **Installed multer** package
2. **Added multer.any() middleware** to app.js globally
3. **Fixed frontend headers** - removed manual Content-Type to let axios handle it
4. **Completely redesigned UI** - from confusing tabs to clean, simple cards

---

## 🚀 Quick Start (2 minutes)

### Terminal 1: Start Backend

```bash
cd /Users/xom/Documents/Projects/Guider/server
npm run dev
```

**Expected output:** `Server running on http://localhost:5000`

### Terminal 2: Start Frontend

```bash
cd /Users/xom/Documents/Projects/Guider/client
npm start
```

**Expected output:** Browser opens to `http://localhost:3000`

---

## ✅ Verification Test (Follow These Steps)

### Step 1: Login

- Go to `http://localhost:3000`
- Log in with your candidate account

### Step 2: Go to Profile Page

- Click on your profile or go to candidate dashboard
- Find the "Complete Your Profile" section

### Step 3: UPDATE BASIC INFORMATION

Fill in these fields:

- **Professional Title:** "Full Stack Developer"
- **Bio:** "Passionate about building great software"
- **Location:** "San Francisco, CA"

### Step 4: ADD AN EXPERIENCE

Click "+ Add" under Work Experience:

- **Company:** "Tech Corp"
- **Position:** "Senior Developer"
- **Start Date:** 2020-01-15
- **End Date:** (leave blank for current job)
- **Description:** "Led team of 5 developers"

### Step 5: ADD EDUCATION

Click "+ Add" under Education:

- **School:** "Stanford University"
- **Degree:** "Bachelor of Science"
- **Field:** "Computer Science"
- **Graduation Date:** 2020-05-20

### Step 6: ADD A SKILL

Click "+ Add" under Skills:

- Enter "React"
- Click OK
- Repeat for "Node.js" and "Python"

### Step 7: SUBMIT

Click "Save Profile" button

---

## 🔍 What to Look For - SUCCESS INDICATORS

### ✅ Immediate (After clicking Save):

- [ ] No errors appear in console
- [ ] Green message appears: "✅ Profile updated successfully!"
- [ ] Page doesn't crash or hang

### ✅ DevTools Network Check:

1. Open browser DevTools (F12)
2. Go to **Network** tab
3. Click "Save Profile"
4. Look for request: `PUT /api/profile`
   - [ ] Status should be **200** (green)
   - [ ] Response should contain `"message": "Profile updated successfully"`
   - [ ] Response should contain updated user object with your title, bio, location

### ✅ Database Persistence (The Real Test):

1. **Refresh the page** (Cmd+R or Ctrl+R)
2. Go back to profile page
3. Check if your data is still there:
   - [ ] Title shows "Full Stack Developer"
   - [ ] Bio shows "Passionate about building great software"
   - [ ] Location shows "San Francisco, CA"
   - [ ] Experience shows "Tech Corp"
   - [ ] Education shows "Stanford University"
   - [ ] Skills show "React", "Node.js", "Python"

**If all data persists after refresh = ✅ FIXED!**

---

## ❌ Troubleshooting

### Problem: "❌ Failed to update profile"

**Solution:**

1. Check backend console - there should be a log: `[Profile Update] User ... updated with: [...]`
2. If no log appears, the request didn't reach backend
3. Check that `Authorization: Bearer <token>` is being sent (DevTools Network tab)

### Problem: Data disappears after refresh

**Solution:**

1. Check MongoDB - data might not be saving
2. Run backend with debug: `npm run dev` (should show console logs)
3. Check the response from PUT request in DevTools - does it show the updated data?

### Problem: "Cannot read property 'role' of null"

**Solution:**

1. Make sure you're logged in
2. Check localStorage: Open DevTools Console → `localStorage.getItem('user')` should return user object

### Problem: CORS error

**Solution:**

- Make sure backend is running on localhost:5000
- Check app.js has CORS enabled (it should)
- Frontend should be on localhost:3000

### Problem: Form fields not updating

**Solution:**

- Clear browser cache (Cmd+Shift+Delete)
- Hard refresh (Cmd+Shift+R)
- Check if ProfileSetup.js loaded correctly

---

## 📊 Advanced Testing (Optional)

### Test via API directly (curl)

```bash
# 1. Get your token
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"your@email.com","password":"password"}' | jq -r '.token')

# 2. Update profile
curl -X PUT http://localhost:5000/api/profile \
  -H "Authorization: Bearer $TOKEN" \
  -F "title=Test Engineer" \
  -F "bio=Test bio" \
  -F "location=Test City" \
  -F "experience=[]" \
  -F "education=[]" \
  -F "skills=[]"
```

Expected response:

```json
{
  "message": "Profile updated successfully",
  "user": {
    "_id": "...",
    "email": "your@email.com",
    "title": "Test Engineer",
    "bio": "Test bio",
    "location": "Test City",
    ...
  }
}
```

### Check MongoDB directly

```javascript
// In MongoDB shell
db.users.findOne({ email: "your@email.com" });
```

Should show your updated fields.

---

## 📝 Key Changes Made

### Backend Changes (server/)

- ✅ `server/src/app.js` - Added multer middleware
- ✅ `server/routes/profile.js` - Enhanced with better logging
- ✅ `server/package.json` - Added multer package

### Frontend Changes (client/)

- ✅ `client/src/pages/ProfileSetup.js` - Complete rewrite:
  - Removed tabs → Added cards
  - Removed manual Content-Type header
  - Added real-time validation
  - Added colored success/error messages

---

## 🎯 Success Criteria

All of these should pass:

- [ ] Save profile without errors
- [ ] See green success message
- [ ] PUT request shows 200 status
- [ ] New tab refresh - data persists
- [ ] Browser console - no errors
- [ ] DevTools Network - response contains updated data

If all pass = **Profile update is FIXED! 🎉**

---

## Need Help?

Check these files to debug:

1. Backend logs: Run `npm run dev` and watch console
2. Frontend console: F12 → Console tab
3. Network request: F12 → Network tab → Filter to "api/profile"
4. Response data: Click the request → Response tab

Good luck! 🚀
