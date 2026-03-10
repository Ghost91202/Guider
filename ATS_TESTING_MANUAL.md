# ATS Dashboard - Complete Testing Manual

## Overview

The ATS Dashboard has been completely refactored with:

- ✅ Fixed authentication middleware (async with DB user fetch)
- ✅ Separated layout components (Navbar + Sidebar)
- ✅ 8 independent page modules
- ✅ Clean main dashboard container (118 lines, down from 1453)

## Pre-Test Checklist

### 1. Server Status

```bash
# Terminal 1: Start the backend server
cd /Users/xom/Documents/Projects/Guider/server
npm install  # if needed
npm start
# Expected: Server running on http://localhost:5000
```

### 2. Client Setup

```bash
# Terminal 2: Start the frontend dev server
cd /Users/xom/Documents/Projects/Guider/client
npm install  # if needed
npm start
# Expected: App running on http://localhost:3000
```

## Test Phase 1: Authentication Flow

### Test 1.1: Login with Recruiter Account

**Step 1:** Navigate to http://localhost:3000/login
**Step 2:** Enter recruiter credentials

- Email: test.recruiter@example.com (or your admin account)
- Password: correct password

**Expected Result:**

- ✅ Login success
- ✅ Redirected to dashboard
- ✅ Token stored in localStorage
- ✅ No "Only recruiters can access this" error

**Key Verification Points:**

- Open DevTools → Application → LocalStorage
- Should see: `token` and `user` (with role: "recruiter")

### Test 1.2: Verify Auth Middleware

**Step 1:** Open DevTools → Network tab
**Step 2:** Filter for API calls to `/api/ats/`
**Step 3:** Look for Authorization header: `Bearer [token]`

**Expected Result:**

- ✅ All ATS requests have valid Authorization header
- ✅ Backend returns 200 status (not 403 "Only recruiters")
- ✅ User role properly validated in middleware

---

## Test Phase 2: Dashboard Access & Navigation

### Test 2.1: Dashboard Overview Page

**Step 1:** Login as recruiter (from Test 1.1)
**Step 2:** Should land on `/recruiter?tab=overview`

**Expected Result:**

- ✅ Overview page loads
- ✅ Metric cards display (Total Jobs, Applicants, Shortlisted, Interviews)
- ✅ Pipeline board visible with drag-drop interface
- ✅ Recent applications list shown

**Debug if fails:**

```javascript
// In browser console:
localStorage.getItem("user"); // Should have role: 'recruiter'
// Check Network tab for /api/ats/dashboard/overview request
```

### Test 2.2: Navbar Functionality

**Expected Elements:**

- ✅ "Guider ATS" branding (top-left)
- ✅ Search input (job/candidate search)
- ✅ Notifications bell icon
- ✅ Messages badge
- ✅ "Post Job" button (blue)
- ✅ Profile dropdown menu
- ✅ Menu toggle button (mobile)

**Test 2.3: Sidebar Navigation**
**Expected Menu Items:**

- ✅ Overview (with icon)
- ✅ My Jobs
- ✅ Applicants
- ✅ Pipeline
- ✅ Talent Pool
- ✅ Interviews
- ✅ Analytics
- ✅ Settings

**Test Sidebar Click:**

1. Click "My Jobs" → URL changes to `?tab=myjobs`
2. Click "Applicants" → URL changes to `?tab=applicants`
3. Click "Settings" → URL changes to `?tab=settings`

**Expected Result:**

- ✅ URL updates with correct tab parameter
- ✅ Page content changes
- ✅ Active menu item highlighted in blue

---

## Test Phase 3: Individual Page Components

### Test 3.1: My Jobs Page (`?tab=myjobs`)

**Expected Features:**

- ✅ "Post New Job" form visible
- ✅ Form fields: title, description, location, salary, skilled
- ✅ Job card grid below (if jobs exist)
- ✅ Filter tabs: All, Active, Paused, Closed
- ✅ Pagination controls

**Test Post a Job:**

1. Click "Post New Job"
2. Fill form:
   - Title: "Senior React Developer"
   - Description: "Looking for an experienced React dev..."
   - Location: "San Francisco, CA"
   - Salary: "$120k-140k"
   - Skills: "React, TypeScript, GraphQL"
3. Click "Post Job"

**Expected Result:**

- ✅ Form submits successfully
- ✅ Toast notification: "Job posted successfully"
- ✅ New job appears in job grid

### Test 3.2: Applicants Page (`?tab=applicants`)

**Expected Features:**

- ✅ Filter bar with: Job dropdown, Stage dropdown, Experience input, Location input
- ✅ Responsive applicants table
- ✅ Columns: Candidate name/email, Job, Stage, Applied Date
- ✅ Pagination (20 per page)

**Test Filtering:**

1. Select a job from dropdown
2. Select a stage (e.g., "Screening")
3. Enter experience: "3"
4. Click Filter button

**Expected Result:**

- ✅ Table updates with filtered results
- ✅ Pagination resets to page 1
- ✅ No errors in console

### Test 3.3: Pipeline Page (`?tab=pipeline`)

**Expected Features:**

- ✅ 7-column Kanban board:
  - Applied
  - Screening
  - Shortlisted
  - Interview
  - Offer
  - Hired
  - Rejected
- ✅ Candidate cards in each column
- ✅ Drag-drop functionality

**Test Drag-Drop:**

1. Find a candidate card in "Applied" column
2. Drag to "Screening" column
3. Drop

**Expected Result:**

- ✅ Card moves to new column
- ✅ API call fires to update stage
- ✅ Page doesn't refresh (smooth transition)
- ✅ No errors in console

### Test 3.4: Candidates Page (`?tab=candidates`)

**Expected Features:**

- ✅ Search form with Keyword, Location, Experience inputs
- ✅ "Search" button
- ✅ Results grid (if searched)
- ✅ Candidate cards with actions (Save, Invite)

**Test Search:**

1. Enter keyword: "javascript"
2. Enter location: "New York"
3. Enter min experience: "2"
4. Click "Search"

**Expected Result:**

- ✅ API call to `/api/candidateSearch/advanced-search`
- ✅ Results appear below
- ✅ No errors in console

### Test 3.5: Interviews Page (`?tab=interviews`)

**Expected Features:**

- ✅ "Schedule Interview" button
- ✅ Existing interviews list
- ✅ Interview cards with candidate, date, time, status
- ✅ Modal form for scheduling

**Test Schedule Interview:**

1. Click "Schedule Interview"
2. Select candidate
3. Pick date and time
4. Enter meeting link
5. Click "Schedule"

**Expected Result:**

- ✅ Modal closes
- ✅ New interview appears in list
- ✅ No errors in console

### Test 3.6: Analytics Page (`?tab=analytics`)

**Expected Features:**

- ✅ Hiring funnel chart
- ✅ Conversion rate metrics
- ✅ Jobs overview statistics
- ✅ Interviews overview

**Expected Result:**

- ✅ Data loads and displays
- ✅ Charts render properly
- ✅ Numbers make sense (based on your data)

### Test 3.7: Settings Page (`?tab=settings`)

**Expected Features:**

- ✅ Profile Info section (editable)
- ✅ Fields: Name, Email, Phone, Company
- ✅ Edit/Save buttons
- ✅ Account Settings section
- ✅ Logout button

**Test Edit Profile:**

1. Click "Edit Profile"
2. Change your name
3. Click "Save"

**Expected Result:**

- ✅ Profile saves
- ✅ Form switches to read-only mode
- ✅ Changes persist (check localStorage)

---

## Test Phase 4: Error Cases

### Test 4.1: Non-Recruiter Access

**Step 1:** Login with job seeker account (role: "jobseeker")
**Step 2:** Try to navigate to `/recruiter`

**Expected Result:**

- ✅ Access Denied message
- ✅ Red error styling
- ✅ Button to redirect to login
- ✅ NO crash or 500 error

### Test 4.2: Expired Token

**Step 1:** Open DevTools → Application → LocalStorage
**Step 2:** Delete the token
**Step 3:** Refresh page

**Expected Result:**

- ✅ Redirected to `/login`
- ✅ Clean error handling
- ✅ NO console errors

### Test 4.3: Network Error

**Step 1:** Open DevTools → Network tab
**Step 2:** Throttle to "Offline"
**Step 3:** Try to fetch data (e.g., click on a page)

**Expected Result:**

- ✅ Error handled gracefully
- ✅ Console shows API error (not crash)
- ✅ No "white screen of death"

---

## Test Phase 5: Mobile Responsiveness

### Test 5.1: Sidebar Toggle (Mobile)

**Step 1:** Open DevTools (Ctrl+Shift+I)
**Step 2:** Click mobile preset (iPhone 12)
**Step 3:** Refresh page
**Step 4:** Click hamburger menu icon (top-left)

**Expected Result:**

- ✅ Sidebar slides in as overlay
- ✅ Click X to close
- ✅ Click outside to dismiss
- ✅ Menu items clickable
- ✅ On desktop: sidebar fixed (not toggle menu)

### Test 5.2: Navbar Responsiveness

**Expected:**

- ✅ Search input hidden on mobile
- ✅ Notifications still visible
- ✅ Profile menu works
- ✅ No horizontal scroll

### Test 5.3: Content Area

**Expected:**

- ✅ Tables scroll horizontally on small screens
- ✅ Forms stack properly
- ✅ Cards responsive
- ✅ Buttons accessible on mobile

---

## Browser Console Checks

### During Authentication

```javascript
// After login, run:
JSON.parse(localStorage.getItem("user"));
// Expected: { _id: "...", role: "recruiter", name: "...", ... }

localStorage.getItem("token");
// Expected: JWT token starting with "eyJ..."
```

### During API Calls

**Check Network tab:**

- ✅ All `/api/ats/*` requests have status 200
- ✅ Authorization header present: `Bearer [token]`
- ✅ Response data structure matches component expectations

**Check Console:**

- ✅ No red errors
- ✅ No 403 "Only recruiters can access this"
- ✅ No undefined reference errors

---

## Known API Endpoints Being Used

| Page       | Endpoint                                   | Method | Purpose                |
| ---------- | ------------------------------------------ | ------ | ---------------------- |
| Overview   | `/api/ats/dashboard/overview`              | GET    | Metrics & applications |
| My Jobs    | `/api/ats/recruiter/jobs`                  | GET    | List jobs              |
| My Jobs    | `/api/ats/recruiter/jobs`                  | POST   | Create new job         |
| My Jobs    | `/api/ats/recruiter/jobs/:id/status`       | PATCH  | Update job status      |
| Applicants | `/api/ats/recruiter/applicants`            | GET    | List applicants        |
| Pipeline   | `/api/ats/recruiter/application/:id/stage` | PATCH  | Move candidate stage   |
| Candidates | `/api/candidateSearch/advanced-search`     | POST   | Search candidates      |
| Interviews | `/api/ats/recruiter/interviews`            | GET    | List interviews        |
| Interviews | `/api/ats/recruiter/interview/schedule`    | POST   | Schedule interview     |

---

## Quick Troubleshooting

| Issue                             | Solution                                                                                                                         |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| "Only recruiters can access this" | 1. Check user.role is "recruiter"<br/>2. Restart server (middleware reload)<br/>3. Verify token length isn't corrupted           |
| Pages not loading                 | 1. Check `/pages/ATS/*.js` files exist<br/>2. Check imports in ATSDashboard.js<br/>3. Check browser console for import errors    |
| Navigation not working            | 1. Check URL has `?tab=` parameter<br/>2. Verify sidebar click handlers<br/>3. Check React Router setup                          |
| API 404 errors                    | 1. Check server routes/ats.js for endpoints<br/>2. Verify server is running<br/>3. Check API URLs in components (localhost:5000) |
| Drag-drop not working             | 1. Check react-beautiful-dnd dependency<br/>2. Verify DragDropContext wrapper<br/>3. Check browser console for dnd errors        |

---

## Success Criteria

Your ATS Dashboard is **production-ready** when:

- ✅ Login succeeds without auth errors
- ✅ All 8 pages load and display content
- ✅ Navigation between pages works smoothly
- ✅ API calls succeed with 200 status
- ✅ Drag-drop pipeline works
- ✅ Mobile responsiveness functions
- ✅ No console errors (warnings OK)
- ✅ Profile logout works
- ✅ Token refresh/persistence works
- ✅ Non-recruiters cannot access dashboard

---

## Next Steps After Testing

1. **UI/UX Polish**
   - Add loading skeletons for better UX
   - Add toast notifications for actions
   - Add error boundaries

2. **Feature Completeness**
   - Implement real-time notifications
   - Add bulk actions in Applicants
   - Add career data export

3. **Production Deployment**
   - Set up environment variables
   - Configure CORS properly
   - Add rate limiting
   - Enable HTTPS

4. **Performance Optimization**
   - Code splitting
   - Image optimization
   - API response caching

---

## Support

If you encounter issues:

1. **Check DevTools → Network** for failed requests
2. **Check DevTools → Console** for JavaScript errors
3. **Check server logs** for backend errors
4. **Verify database** has test recruiter account
5. **Check API response** structure matches component expectations
