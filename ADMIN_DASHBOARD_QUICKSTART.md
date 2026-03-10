# Admin Dashboard - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Prepare an Admin User

Run this in your MongoDB connection:

```javascript
// Replace USER_ID with an actual user's MongoDB ID
db.users.updateOne(
  { _id: ObjectId("USER_ID") },
  {
    $set: {
      role: "super_admin",
      adminLevel: "super_admin",
      permissions: ["manage_all"],
    },
  },
);
```

Or if you don't have a user yet, create one:

```javascript
db.users.insertOne({
  name: "Super Admin",
  email: "admin@test.com",
  phone: "9999999999",
  password: "$2a$10$...", // bcrypted password
  role: "super_admin",
  adminLevel: "super_admin",
  permissions: ["manage_all"],
  isActive: true,
  createdAt: new Date(),
});
```

### Step 2: Start Backend Server

```bash
cd server
npm install
npm run dev
```

### Step 3: Start Frontend

```bash
cd client
npm install
npm start
```

### Step 4: Access Admin Panel

```
http://localhost:3000/admin/login
```

---

## 🧪 Testing the Dashboard

### Login

- **Username/Email**: admin@test.com
- **Phone**: 9999999999 (if using phone)
- **Password**: Use the password you set

### Feature Testing Checklist

#### ✅ Dashboard Overview

- [ ] View total statistics
- [ ] See user distribution chart
- [ ] Check problem difficulty distribution
- [ ] View activity trend for last 30 days
- [ ] Click on stat cards (should show details)

#### ✅ Coding Problems Management

- [ ] Click "Add Problem" button
- [ ] Fill in problem form:
  - Title: "Two Sum"
  - Description: "Find two numbers..."
  - Difficulty: "Easy"
  - Tags: "Array, Hashing"
  - Time Limit: 1
  - Memory Limit: 256
- [ ] Click "Create Problem"
- [ ] Verify problem appears in table
- [ ] Edit the problem
- [ ] Change difficulty to "Medium"
- [ ] Save changes
- [ ] Search for problem by title
- [ ] Filter by difficulty
- [ ] Delete problem (if Super Admin)

#### ✅ Interview Questions

- [ ] Add new question
- [ ] Fill form with:
  - Question: "Tell me about yourself"
  - Category: "HR Interview Questions"
  - Difficulty: "Easy"
  - Sample Answer: "..."
- [ ] Add key points (multiline)
- [ ] Add tips (multiline)
- [ ] Save question
- [ ] Edit question
- [ ] Search by question text
- [ ] Filter by category
- [ ] Delete question

#### ✅ Users Management

- [ ] View all users in table
- [ ] Search by name/email
- [ ] Filter by role
- [ ] Edit user role
- [ ] Ban/Unban a user
- [ ] Verify status changes
- [ ] Navigate through pagination

#### ✅ Bulk Upload

- [ ] Download JSON template for problems
- [ ] Download CSV template
- [ ] Create sample data file:
  ```json
  {
    "problems": [
      {
        "title": "Array Sum",
        "description": "Find sum of array",
        "difficulty": "Easy",
        "tags": "Array",
        "timeLimit": 1,
        "memoryLimit": 256
      }
    ]
  }
  ```
- [ ] Upload file
- [ ] Verify problems were imported
- [ ] Check error report (if any)
- [ ] Try invalid file format (should show error)
- [ ] Try CSV with invalid data (should report errors)

#### ✅ Admin Logs (Super Admin)

- [ ] Navigate to "Admin Logs"
- [ ] View timeline of actions
- [ ] See CREATE/UPDATE/DELETE actions
- [ ] View action details
- [ ] Verify timestamp accuracy
- [ ] Navigate through log pages

#### ✅ Responsive Design

- [ ] View on desktop (full sidebar)
- [ ] Resize to tablet (sidebar collapses)
- [ ] Resize to mobile (bottom navigation)
- [ ] Verify all buttons work on mobile
- [ ] Test form inputs on mobile

---

## 📊 Sample Data for Testing

### Test Problems JSON

```json
{
  "problems": [
    {
      "title": "Two Sum",
      "description": "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.",
      "difficulty": "Easy",
      "tags": "Array,HashTable",
      "timeLimit": 1,
      "memoryLimit": 256
    },
    {
      "title": "Longest Substring Without Repeating Characters",
      "description": "Given a string s, find the length of the longest substring without repeating characters.",
      "difficulty": "Medium",
      "tags": "String,SlidingWindow",
      "timeLimit": 2,
      "memoryLimit": 512
    },
    {
      "title": "Merge k Sorted Lists",
      "description": "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.",
      "difficulty": "Hard",
      "tags": "LinkedList,HeapPriorityQueue",
      "timeLimit": 3,
      "memoryLimit": 1024
    }
  ]
}
```

### Test Questions JSON

```json
{
  "questions": [
    {
      "question": "Describe your greatest professional achievement",
      "category": "Behavioral Interview Questions",
      "difficulty": "Medium",
      "sampleAnswer": "In my previous role at Company X, I led a team of 5 engineers to redesign the payment system, resulting in 40% faster transactions and 99.9% uptime.",
      "company": "General",
      "keyPoints": [
        "Use specific metrics",
        "Show leadership",
        "Highlight impact"
      ],
      "tips": [
        "Tell a story with beginning, middle, end",
        "Focus on your role",
        "Connect to job responsibilities"
      ]
    },
    {
      "question": "Design a URL shortener service",
      "category": "System Design Questions",
      "difficulty": "Hard",
      "sampleAnswer": "Use a database to store mappings, implement hashing for short codes, use caching layer for frequently accessed URLs, and a queue for cleanup of expired URLs.",
      "company": "Google",
      "keyPoints": [
        "Database schema",
        "Hashing algorithm",
        "Caching strategy",
        "Rate limiting"
      ],
      "tips": [
        "Ask clarifying questions first",
        "Discuss tradeoffs",
        "Consider scale"
      ]
    }
  ]
}
```

---

## 🔍 Common Issues & Solutions

### Issue: Login fails with "Invalid credentials"

**Common Causes:**

- Email/phone doesn't exist in database
- User role is not admin
- Password is incorrect

**Solution:**

1. Verify user exists: `db.users.findOne({ email: "admin@test.com" })`
2. Check role is "admin" or "super_admin"
3. Reset user's password and try again

### Issue: Bulk upload says "Validation failed"

**Common Causes:**

- Missing required fields
- Invalid difficulty level
- Wrong number format for limits

**Solution:**

1. Check required fields: title, description, difficulty for problems
2. Verify difficulty is exactly: "Easy", "Medium", or "Hard"
3. Ensure timeLimit and memoryLimit are numbers

### Issue: Can't delete items

**Common Causes:**

- Not a Super Admin
- Permissions not set

**Solution:**

1. Verify user role: `db.users.findOne({ _id: ObjectId("YOUR_ID") }).role`
2. Should show "super_admin"
3. If not, update with: `db.users.updateOne({ _id: ObjectId("YOUR_ID") }, { $set: { role: "super_admin" } })`

### Issue: Charts not showing

**Common Causes:**

- No data in database
- Server connection issues

**Solution:**

1. Check browser console (F12)
2. Look for network errors
3. Verify MongoDB has sample data
4. Check server is running (npm run dev)

---

## ⌨️ Keyboard Shortcuts

- `Tab` - Navigate between form fields
- `Enter` - Submit form or click focused button
- `Escape` - Close dialogs (if implemented)

---

## 🎯 Next Steps

After verifying all features work:

1. **Add More Test Data**
   - Upload multiple problems via bulk upload
   - Create various question types
   - Add users with different roles

2. **Test Edge Cases**
   - Upload very large CSV files
   - Try duplicate entries
   - Test with special characters

3. **Monitor Logs**
   - Create various actions
   - Check admin action logs are recording
   - Verify timestamps and details

4. **Test Performance**
   - Load dashboard with thousand+ records
   - Check pagination performance
   - Monitor network requests

---

## 📞 Testing Support

If you encounter issues:

1. Check browser console: `F12` → Console tab
2. Check server logs: Look at terminal where `npm run dev` running
3. Verify MongoDB: `mongo` → `db.users.count()`
4. Check network: `F12` → Network tab, look for failed requests

---

## ✨ Tips for Best Testing Experience

- **Use Incognito**: Avoid cache issues
- **Fresh Token**: Logout and login again if making admin changes
- **Check Logs**: Always check admin logs after actions
- **Verify Data**: After bulk upload, refresh and check table
- **Test Offline**: Try uploading with bad network connection
- **Check Persistence**: Refresh page and verify data is still there

---

Good luck testing the Admin Dashboard! 🚀
