# 🧪 Quick Testing Guide

## Setup & Data Generation

### Step 1: Seed Database with Test Data

```bash
cd server
npm run seed
```

**Output:**

```
✅ Connected to MongoDB
🧹 Cleared existing data
✅ Created 4 companies
✅ Created 3 recruiters
✅ Created 15 job seeker candidates
✅ Created 20 job postings
✅ Created 30 applications

📊 Summary:
- Companies: 4
- Recruiters: 3
- Candidates: 15
- Jobs: 20
- Applications: 30
```

### Step 2: Start Backend & Frontend

```bash
# Terminal 1 - Backend
cd server
npm start
# Output: Backend running on http://localhost:5000

# Terminal 2 - Frontend
cd client
npm start
# Opens http://localhost:3000
```

---

## Test Scenarios

### Scenario 1: Recruiter Searching Candidates

**Credentials:**

- Email: `sarah.recruiter@techcorp.example.com`
- Password: `Password123`

**Steps:**

1. Login with recruiter email
2. Click "Find Candidates" in sidebar
3. Try filters:
   - Enter keyword: "React"
   - Click "Search Candidates"
   - Results show candidates with React skills
4. Click "View Profile" on any candidate
5. See detailed profile with:
   - Skills with experience levels
   - Education history
   - Certifications
   - Ratings from other recruiters
   - "Rate Candidate" button
6. Click "Rate Candidate"
   - Select 1-5 stars
   - Add comments
   - Submit

**Expected:**

- ✅ Search returns candidates
- ✅ Profile displays all details
- ✅ Rating saved successfully
- ✅ Can rate candidates

---

### Scenario 2: Candidate Tracking Applications

**Credentials:**

- Email: `candidate1@example.com`
- Password: `Password123`

**Steps:**

1. Login with candidate email
2. Click "My Applications" in sidebar (shows `/job-tracker`)
3. See stats:
   - Total applications (30 in seed)
   - Shortlisted count
   - Interview count
   - Offer count
4. Click on an application card to expand
5. See:
   - Job title and company
   - Current status (applied, shortlisted, etc.)
   - Timeline of activities
   - Recruiter feedback if available
   - Interview details if scheduled
6. Click "Rate This Job/Company"
   - Leave 1-5 star rating
   - Add comments
   - Submit
7. Click "Withdraw Application" (if not rejected)

**Expected:**

- ✅ Applications load with correct status
- ✅ Timeline shows all activities
- ✅ Can rate companies
- ✅ Can withdraw applications

---

### Scenario 3: Boolean Search

**Steps:**

1. As recruiter, go to `/search-candidates`
2. Click "Boolean Search" toggle
3. Try queries:
   - `(React AND Node.js)`
   - `(Python OR Java) AND Docker`
   - `JavaScript NOT React`
4. Click "Search Candidates"

**Expected:**

- ✅ Results show only candidates matching Boolean expression
- ✅ Complex queries work correctly

---

### Scenario 4: Saved Searches

**Steps:**

1. As recruiter, set up filters:
   - Work mode: Remote
   - Experience: 5-10 years
   - Skills: React, Node.js
2. Click "Save Search"
3. Enter name: "Senior Full-Stack Remote"
4. Confirm save
5. Change filters to something else
6. Under "Saved Searches", click "Senior Full-Stack Remote"
7. All filters auto-populate

**Expected:**

- ✅ Filters saved correctly
- ✅ Can reload saved search
- ✅ All filters restore properly

---

### Scenario 5: Recruiter Managing Applications

_Note: This requires viewing applicants for a job_

**Steps:**

1. As recruiter, go to `/recruiter` (Recruiter Dashboard)
2. Click on "View Applicants" for a job
3. See list of candidates who applied
4. Click on a candidate to see their profile
5. From profile, can:
   - Rate candidate (1-5 stars)
   - Add comments
6. Back to applicants list
7. Click "Update Status"
   - Change from "applied" to "reviewed"
   - Add notes
8. Click "Send Interview Invite"
   - Add message
   - Select interview type (phone/video/in-person)
   - Set interview date
   - Submit

**Expected:**

- ✅ Applicants list shows all candidates
- ✅ Status updates reflect in database
- ✅ Invites sent successfully
- ✅ Interview details stored

---

### Scenario 6: Application Status Flow

**Steps:**

1. As recruiter, navigate to recruiter dashboard
2. View "recruiter/stats" endpoint
3. See breakdown:
   - Total applications
   - By status (applied, reviewed, shortlisted, interview, offer, rejected)
   - Invites sent
   - Interviews scheduled

**Expected:**

- ✅ Stats update as you change statuses
- ✅ All counters accurate

---

### Scenario 7: Pagination Testing

**Steps:**

1. As recruiter, search for candidates (no filters = all candidates)
2. Search returns results in pages of 10
3. See pagination controls at bottom
4. Click "Next" button
5. Results change to page 2
6. Current page indicator shows "Page 2 of X"
7. Click page numbers to jump directly

**Expected:**

- ✅ Pagination works smoothly
- ✅ Results don't duplicate across pages
- ✅ Previous/Next buttons disabled appropriately

---

### Scenario 8: Profile Picture Display

**Steps:**

1. View candidate profile
2. See profile picture in header
3. Check search results
4. See profile pictures on candidate cards

**Expected:**

- ✅ Gravatar images load correctly
- ✅ Images display in consistent size/style

---

## API Testing (using Postman/cURL)

### Test Recruiter Stats

```bash
curl -X GET http://localhost:5000/api/applications/recruiter/stats \
  -H "Authorization: Bearer <recruiter_token>"
```

**Expected Response:**

```json
{
  "totalJobs": 20,
  "totalApplications": 30,
  "applicationsByStatus": {
    "applied": 8,
    "reviewed": 5,
    "shortlisted": 7,
    "interview": 5,
    "offer": 3,
    "rejected": 2
  },
  "invitesSent": 10,
  "interviewsScheduled": 5
}
```

### Test Get My Applications (as candidate)

```bash
curl -X GET http://localhost:5000/api/applications/my-applications \
  -H "Authorization: Bearer <candidate_token>"
```

**Expected Response:**

```json
[
  {
    "_id": "...",
    "jobId": { "title": "Senior React Developer", ... },
    "recruiterId": { "name": "Sarah Johnson", ... },
    "status": "applied",
    "appliedAt": "2026-03-01T...",
    "activities": [...],
    ...
  },
  ...
]
```

### Test Seed Data Verification

```bash
# After seeding, check MongoDB
mongosh
use guider
db.users.countDocuments({role: 'jobseeker'}) # Should be 15
db.users.countDocuments({role: 'recruiter'}) # Should be 3
db.jobs.countDocuments()                     # Should be 20
db.applications.countDocuments()             # Should be 30
db.companies.countDocuments()                # Should be 4
```

---

## Troubleshooting

### Issue: Seed data not generating

**Solution:**

1. Ensure MongoDB is running
2. Check MONGO_URI in .env
3. Try `npm run seed` again
4. Check console for detailed errors

### Issue: Cannot find candidates in search

**Solution:**

1. Verify seed data was generated
2. Check if logged in as recruiter
3. Try broader search (no filters)
4. Check browser console for API errors

### Issue: Profile pictures not showing

**Solution:**

1. Gravatar service may be down
2. Images should load with correct seed index
3. Try refreshing page
4. Check network tab for image requests

### Issue: Ratings not saving

**Solution:**

1. Verify JWT token is valid
2. Check candidate ID in URL
3. Ensure you're rating correct application
4. Check network tab for 401/403 errors

### Issue: Applications not loading

**Solution:**

1. Verify you're logged in as correct role
2. Check if you have any applications
3. As candidate, seed creates applications for you
4. Check browser console for errors

---

## Performance Benchmarks

Expected response times:

- Search candidates: < 500ms
- Load profile: < 300ms
- Update status: < 200ms
- Save rating: < 300ms
- Load stats: < 200ms
- Pagination switch: < 300ms

---

## Data Validation Examples

### Valid Rating

```json
{
  "rating": 4,
  "comment": "Great candidate, excellent communication skills"
}
```

### Valid Status Update

```json
{
  "status": "interview",
  "notes": "Scheduled for Monday at 2 PM"
}
```

### Valid Invite

```json
{
  "message": "We'd like to schedule a technical interview...",
  "interviewDate": "2026-03-15T14:00:00Z",
  "interviewType": "video"
}
```

---

## Next Steps After Testing

1. ✅ Verify all CRUD operations work
2. ✅ Check pagination with large datasets
3. ✅ Test Boolean search with complex queries
4. ✅ Verify role-based access control
5. ✅ Load test with concurrent users
6. ✅ Check database query performance
7. Deploy to staging environment
8. User acceptance testing
9. Production deployment

---

**Testing Complete When:**

- ✅ All scenarios pass
- ✅ No console errors
- ✅ Pagination works smoothly
- ✅ Ratings save correctly
- ✅ Search returns relevant results
- ✅ Status updates reflect immediately
- ✅ Profile details display completely
- ✅ All links navigate correctly

---

**Happy Testing! 🎉**
