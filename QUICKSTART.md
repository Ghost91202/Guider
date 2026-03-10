# Quick Start - Guider Job Portal

## 🚀 Get Running in 5 Minutes

### Prerequisites

- Node.js v14+
- MongoDB running locally or MongoDB Atlas

### Step 1: Start MongoDB

```bash
# macOS with Homebrew
brew services start mongodb-community

# Verify it's running
mongo --version
```

### Step 2: Reset Database (First Time Only)

```bash
cd server
node reset-db.js
# This removes any bad indexes and clears old data
```

### Step 3: Start Backend (Terminal 1)

```bash
cd server
npm install  # if first time
npm start
# Should output: Backend running on http://localhost:5000
```

### Step 4: Start Frontend (Terminal 2)

```bash
cd client
npm install  # if first time
npm start
# Should open http://localhost:3000 automatically
```

## 🧪 Test the App

### 1. Register

- Click "Sign Up" on navbar
- Fill in:
  - Name: John Doe
  - Email: john@example.com
  - Phone: 1234567890 (10 digits)
  - Password: password123
  - Role: Job Seeker
- Click "Create Account"

### 2. Complete Profile (New Page!)

_Once logged in you will see a sidebar with icons on the left for navigating between Dashboard, Jobs, and your profile. It appears on every page when signed in._

- Add Professional Title: "Senior Engineer"
- Add Bio: "Experienced developer"
- Add Location: "San Francisco, CA"
- Switch to Experience tab:
  - Add Company: "Tech Corp"
  - Position: "Software Engineer"
  - Dates: 2020-01-01 to 2023-01-01
- Switch to Education tab:
  - School: "Stanford"
  - Degree: "B.S."
  - Field: "Computer Science"
- Switch to Skills tab:
  - Click "Add Skill"
  - Type "JavaScript" and click Add
  - Add more: React, Node.js, MongoDB
- Click "Save & Continue"

### 3. View Dashboard

- After completing your profile you will be redirected to the dashboard or click "Dashboard" in the navbar
- The dashboard displays your submitted applications and placeholder sections for invites, updates, and job news

### 4. Login Test

- Logout from navbar
- Go to Login
- Try logging in with **email**: john@example.com
- Try logging in with **phone**: 1234567890
- Both should work!

### 4. MFA Test (Stub)

- After login, if you see "Verify Your Identity" screen:
  - Any 6-digit code works (e.g., "123456")
  - In production, this would be a real SMS/email OTP

## 📁 Key Files Changed/Created

### Frontend

```
✨ NEW: /client/src/pages/ProfileSetup.js
📝 UPDATED: /client/src/pages/Register.js (added phone field)
📝 UPDATED: /client/src/pages/Login.js (email OR phone + MFA)
📝 UPDATED: /client/src/App.js (added /profile-setup route)
```

### Backend

```
✨ NEW: /server/middleware/auth.js (JWT verification)
✨ NEW: /server/routes/profile.js (profile endpoints)
📝 UPDATED: /server/src/app.js (added /api/profile route)
📝 UPDATED: /server/routes/auth.js (email/phone login)
📝 UPDATED: /server/models/User.js (phone, MFA, profiles)
```

### Documentation

```
✨ CREATED: /CHANGES.md (detailed changelog)
📝 UPDATED: /SETUP.md (comprehensive guide)
```

## 🔑 Key Features

| Feature                     | Status  | Notes                                                 |
| --------------------------- | ------- | ----------------------------------------------------- |
| Register with Email + Phone | ✅ Done | Phone is 10 digits, must be unique                    |
| Login with Email OR Phone   | ✅ Done | Try both!                                             |
| MFA Framework               | ✅ Done | Stub implementation, ready for Twilio/SendGrid        |
| Job Seeker Profiles         | ✅ Done | Experience, Education, Skills                         |
| Recruiter Accounts          | ✅ Done | Schema supports company fields                        |
| Job Search                  | ✅ Done | Search by title and location                          |
| Job Application             | ✅ Done | Apply to jobs                                         |
| Sidebar navigation & icons  | ✅ Done | Professional layout using react-icons                 |
| Recruiter dashboard         | ✅ Done | Post and manage listings                              |
| Candidate search            | ✅ Done | Search seekers by skills/title/location               |
| Advanced candidate search   | ✅ Done | 10+ filter categories, Boolean search, saved searches |

## ⚠️ Important Notes

### Database Reset

The `reset-db.js` script clears ALL data. It's needed once to fix the old schema.

```bash
cd server && node reset-db.js
```

### MFA is Stub

Currently any 6-digit code works. To implement real OTP:

1. Sign up for Twilio (SMS) or SendGrid (Email)
2. Update `/server/routes/auth.js` verify-mfa endpoint
3. Send actual OTP to user's phone/email
4. Verify real code on backend

### API Runs on :5000

Frontend is hardcoded to use `http://localhost:5000`

```
If running on different machine:
Update /client/src/pages/*.js axios URLs to your server IP
```

## 🐛 Troubleshooting

### "MongoDB Connection Refused"

```bash
# Start MongoDB
brew services start mongodb-community

# Verify
mongo --eval "db.version()"
```

### "Port 5000 Already in Use"

```bash
# Kill process
lsof -ti:5000 | xargs kill -9

# Then restart
npm start
```

### "E11000 Duplicate Key"

```bash
# Run database reset
cd server && node reset-db.js
```

### "Registration shows 500 Error"

1. Check backend console for error
2. Verify MongoDB is running
3. Verify .env variables are set
4. Check network tab in browser DevTools

## 📚 Full Documentation

See [SETUP.md](./SETUP.md) for complete guide
See [CHANGES.md](./CHANGES.md) for detailed changes

## 🎯 Next Features

- Real OTP via SMS/Email
- Job posting by recruiters (use the new recruiter dashboard)
- Applicant tracking dashboard
- Save favorite jobs
- Advanced search/filtering
- Email notifications

---

**Questions?** Check the terminal output and browser console for error messages!
