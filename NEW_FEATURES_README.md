# 🎯 Guider v2.0 - Complete Implementation Guide

## Overview

Guider v2.0 introduces a complete job application management system with:

- ✨ Separated candidate search & results pages
- 📋 Job tracker for candidates
- 👥 Recruiter application management
- 👤 Detailed candidate profiles with ratings
- 📊 Application lifecycle tracking

---

## 🚀 Quick Start (5 Minutes)

### Option 1: Automated Setup

```bash
bash quick-start.sh
```

### Option 2: Manual Setup

**Step 1: Prepare Backend**

```bash
cd server
npm install
npm run seed          # Generate test data
```

**Step 2: Start Services**

```bash
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
cd client
npm install
npm start
```

**Step 3: Access Application**

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

---

## 📋 Test Accounts

### Recruiter Account

```
Email: sarah.recruiter@techcorp.example.com
Password: Password123
Company: TechCorp Solutions
```

### Candidate Accounts

```
Email: candidate1@example.com to candidate15@example.com
Password: Password123 (all candidates)
```

---

## 🎮 Using the App

### As a Recruiter

**1. Find Candidates**

- Click "Find Candidates" in sidebar
- Use filters: skills, experience, salary, work mode
- Click "Search Candidates"
- View results with pagination
- Click "View Profile" for details

**2. Rate Candidates**

- On candidate profile page
- Click "Rate Candidate" button
- Select 1-5 stars
- Add comments
- Submit

**3. Manage Applications**

- From candidate profile, you can:
  - Update application status
  - Send interview invitations
  - Schedule interview dates
  - Add interview notes

**4. View Dashboard**

- Click "Recruiter Dashboard"
- See stats on all your applications
- Monitor hiring pipeline

### As a Candidate

**1. Track Applications**

- Click "My Applications" in sidebar
- See all your applications
- View status (applied, interview, offer, etc.)
- Check recruiter feedback

**2. Interview Details**

- Expand any application
- See interview schedule
- Check interview type (phone, video, in-person)
- Read any notes from recruiter

**3. Rate Employers**

- Expand any application
- Click "Rate This Job/Company"
- Leave 1-5 star rating
- Add your feedback

**4. Manage Applications**

- Withdraw applications (if not rejected)
- See complete activity timeline
- Check offer details if extended

---

## 📊 Database

### What's in the Test Database

- **4 Companies** with realistic profiles
- **3 Recruiters** with different companies
- **15 Job Seeker Candidates** with:
  - Skills with experience levels
  - Education history
  - Certifications
  - Expected salaries
  - Work preferences
- **20 Job Postings** across companies
- **30 Applications** with various statuses:
  - Applied (8)
  - Reviewed (5)
  - Shortlisted (7)
  - Interview (5)
  - Offer (3)
  - Rejected (2)

### Regenerate Data

```bash
cd server
npm run seed
```

---

## 🔌 API Reference

### For Job Seekers

```
GET  /api/applications/my-applications
GET  /api/applications/application/:id
PUT  /api/applications/application/:id/rate
PUT  /api/applications/application/:id/withdraw
```

### For Recruiters

```
GET  /api/applications/recruiter/applicants
GET  /api/applications/recruiter/job/:jobId/applicants
GET  /api/applications/recruiter/candidate/:candidateId
PUT  /api/applications/recruiter/application/:id/status
POST /api/applications/recruiter/application/:id/send-invite
POST /api/applications/recruiter/application/:id/rate
GET  /api/applications/recruiter/stats
```

### For Posting Jobs

```
POST /api/jobs
GET  /api/jobs/:id/applicants
```

---

## 🧪 Testing Checklist

### Basic Functionality

- [ ] Login as recruiter
- [ ] Login as candidate
- [ ] Search for candidates (no filters)
- [ ] Search with filters (skill, salary, experience)
- [ ] Boolean search: `(React AND Node.js)`
- [ ] View candidate profile
- [ ] Rate candidate (as recruiter)
- [ ] View my applications (as candidate)
- [ ] Rate company (as candidate)

### Advanced Features

- [ ] Pagination (test next/previous buttons)
- [ ] Saved searches (save, load, verify filters)
- [ ] Application status tracking
- [ ] Interview scheduling
- [ ] Multiple ratings (one candidate rated by multiple recruiters)
- [ ] Recruiter stats dashboard

### Edge Cases

- [ ] Search with no results
- [ ] Withdraw application
- [ ] Rate application multiple times (should update)
- [ ] View candidate with incomplete profile
- [ ] Pagination boundary (last page, first page)

---

## 🛠️ File Structure

```
Guider/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js          [NEW]
│   │   └── Company.js
│   ├── routes/
│   │   ├── applications.js          [UPDATED]
│   │   ├── auth.js
│   │   ├── jobs.js
│   │   └── candidateSearch.js
│   ├── seed-data.js                 [NEW]
│   ├── package.json                 [UPDATED]
│   └── index.js
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── CandidateSearchPage.js      [NEW]
│   │   │   ├── SearchResultsPage.js        [NEW]
│   │   │   ├── JobTrackerPage.js           [NEW]
│   │   │   ├── CandidateProfilePage.js     [NEW]
│   │   │   └── ...existing pages
│   │   ├── components/
│   │   │   └── Layout.js            [UPDATED]
│   │   └── App.js                   [UPDATED]
│   └── package.json
│
├── FEATURES_UPDATE.md               [NEW]
├── QUICK_TEST_GUIDE.md              [NEW]
├── IMPLEMENTATION_SUMMARY.md        [NEW]
├── quick-start.sh                   [NEW]
└── README.md                        [THIS FILE]
```

---

## 🔍 Key Components

### CandidateSearchPage

- Advanced filtering interface
- Boolean search support
- Saved searches
- Multiple sort options

### SearchResultsPage

- Paginated candidate cards
- Profile navigation
- Sorting controls
- Back button to search

### JobTrackerPage

- Application overview stats
- Expandable application cards
- Timeline of activities
- Interview details
- Offer information
- Rating interface

### CandidateProfilePage

- Comprehensive profile display
- Skills with experience levels
- Education & certifications
- Work experience
- Rating history
- Rating controls

---

## ⚙️ Configuration

### Environment Variables (.env)

```
MONGO_URI=mongodb://localhost:27017/guider
PORT=5000
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### API Base URL (Client)

```javascript
// src/api.js or similar
const API_URL = "http://localhost:5000/api";
```

---

## 🐛 Troubleshooting

### Issue: "Cannot find module 'Application'"

**Solution:** Ensure Application.js exists in server/models/

```bash
ls server/models/Application.js  # Verify it exists
```

### Issue: Seed data fails

**Solution:**

1. Check MongoDB is running
2. Clear existing data: `npm run reset-db`
3. Try seeding again: `npm run seed`

### Issue: Cannot login

**Solution:**

1. Verify .env has correct MONGO_URI
2. Check seed data was created
3. Use correct credentials from seed output

### Issue: Search returns no results

**Solution:**

1. Verify seed data exists: `npm run seed`
2. Try searching without filters
3. Check browser console for API errors
4. Verify JWT token is valid

### Issue: Profile pictures not loading

**Solution:**

1. Gravatar might be temporarily down
2. Check network tab in DevTools
3. Try refreshing page

---

## 📈 Performance Notes

- **Search:** Returns paginated results (10 per page)
- **Pagination:** Smooth navigation with < 500ms response
- **Rating:** Instant UI update with database save
- **Status Update:** Real-time reflection in lists

### Database Indexes

- Applications indexed by jobSeekerId
- Applications indexed by recruiterId
- Applications indexed by status
- Jobs indexed by company

---

## 🎨 UI/UX Features

- **Responsive Design:** Works on mobile, tablet, desktop
- **Status Badges:** Color-coded (blue, green, orange, red)
- **Proficiency Bars:** Visual skill level indicators
- **Timeline View:** Clear activity history
- **Card Expansion:** Smooth expand/collapse animations
- **Loading States:** Skeleton loaders for async operations

---

## 🔒 Security

- **JWT Authentication:** All API calls require valid token
- **Role-Based Access:** Separate endpoints for recruiters/candidates
- **Authorization Checks:** Verify user owns resources
- **Password Hashing:** Bcrypt with salt
- **CORS:** Configured for localhost development

---

## 📱 Mobile Optimization

- Sidebar collapses on mobile
- Touch-friendly buttons (min 44x44px)
- Stack layout for filters
- Readable text sizes
- Optimized images

---

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Update MONGO_URI to production database
- [ ] Set NODE_ENV=production
- [ ] Generate strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Update CORS origins
- [ ] Set up environment variables
- [ ] Run comprehensive tests
- [ ] Load test with realistic data
- [ ] Set up monitoring/logging
- [ ] Backup database
- [ ] Document deployment process

---

## 📚 Documentation

- **FEATURES_UPDATE.md** - Detailed feature descriptions
- **QUICK_TEST_GUIDE.md** - Step-by-step testing scenarios
- **IMPLEMENTATION_SUMMARY.md** - What was built and why
- **SETUP.md** - Original setup documentation
- **CHANGES.md** - Full changelog

---

## 🤝 Support

For issues:

1. Check the troubleshooting section
2. Review test guide for expected behavior
3. Check browser console for errors
4. Verify all dependencies installed
5. Confirm MongoDB is running

---

## 🎯 Next Steps

### Immediate (This Sprint)

- [ ] Complete testing with seed data
- [ ] Performance testing
- [ ] User acceptance testing

### Soon (Next Sprint)

- [ ] Email notifications
- [ ] Resume upload & parsing
- [ ] Interview scheduling UI improvement
- [ ] Bulk operations

### Future (Roadmap)

- [ ] Video interviews
- [ ] Analytics dashboard
- [ ] Messaging system
- [ ] Mobile app

---

## 📊 Statistics

- **Files Created:** 4 pages + 1 model + 1 seed script = 6 new files
- **Files Modified:** 3 (App.js, Layout.js, applications.js)
- **Lines of Code:** 2500+
- **API Endpoints:** 12 new
- **Test Data:** 70+ records
- **Features:** 6 major categories

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Backend starts: `npm start` (server)
- [ ] Frontend starts: `npm start` (client)
- [ ] Test data generated: `npm run seed`
- [ ] Can login as recruiter
- [ ] Can login as candidate
- [ ] Search works with no filters
- [ ] Can view candidate profile
- [ ] Can rate candidates
- [ ] Can track applications
- [ ] Can update application status

---

## 🎉 You're Ready!

Everything is set up and ready to test. Start with:

1. `bash quick-start.sh` (or manual steps above)
2. Login with test credentials
3. Follow QUICK_TEST_GUIDE.md for scenarios
4. Report any issues

---

**Version:** 2.0 (Application Management)
**Status:** ✅ Ready for Testing
**Last Updated:** March 4, 2026

Enjoy! 🚀
