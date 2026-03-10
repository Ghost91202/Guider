# QUICK TEST GUIDE - CANDIDATE DASHBOARD FIXES

## Pre-Test Setup

Make sure both backend and frontend are running:

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

---

## Test 1: Profile Update & Completion Calculation

### Steps:

1. Log in as a candidate
2. Go to Dashboard → Profile Builder
3. Click "Edit Profile" (inline editor)
4. Fill in various profile fields:
   - Title: "Senior React Developer"
   - Bio: "Experienced full-stack developer..."
   - Location: "San Francisco, CA"
   - Add 2-3 skills
   - Add 1 work experience entry
5. Click "Save Profile"

### Expected Results:

- ✅ Profile saves without errors
- ✅ "Profile updated successfully" alert appears
- ✅ Profile completion percentage increases (should be around 60-70%)
- ✅ Dashboard home overview shows updated percentage
- ✅ Profile picture and other fields populate correctly
- ✅ All entered data is visible when reopening Edit Profile

### Debug Commands (Browser Console):

```javascript
// Check saved profile
localStorage.getItem("user");

// Verify API call
fetch("/api/profile", {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
})
  .then((r) => r.json())
  .then(console.log);

// Check profile completion
fetch("/api/candidate-dashboard/overview", {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
})
  .then((r) => r.json())
  .then(console.log);
```

---

## Test 2: Application Tracker

### Steps:

1. Go to Dashboard → Job Search
2. Search for jobs (or use the recommended jobs)
3. Click "Apply" on any job
4. Go to Dashboard → Applications

### Expected Results:

- ✅ Job appears in Applications list
- ✅ Status shows "Applied"
- ✅ Company name and job title visible
- ✅ Applied date is recent
- ✅ Notification appears in Notifications panel

### Debug Commands:

```javascript
fetch("/api/candidate-dashboard/applications", {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
})
  .then((r) => r.json())
  .then(console.log);
```

---

## Test 3: Notifications (Profile View)

### Steps (requires 2 accounts):

1. Account A: Candidate job seeker
2. Account B: Recruiter
3. Log in as recruiter
4. Go to ATS Dashboard → Find Candidates (or similar)
5. Click on Account A's profile
6. Log in as Account A (candidate)
7. Go to Dashboard → Notifications

### Expected Results:

- ✅ Notification appears: "Profile Viewed - [Recruiter Name] viewed your profile"
- ✅ Notification shows in Notifications panel
- ✅ Unread count badge appears if applicable
- ✅ ProfileView record created in database

### Debug Commands:

```javascript
fetch("/api/candidate-dashboard/notifications", {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
})
  .then((r) => r.json())
  .then(console.log);
```

---

## Test 4: Invitations

### Steps (requires 2 accounts):

1. Account A: Candidate
2. Account B: Recruiter
3. Log in as recruiter
4. Find Account A's profile
5. Click "Invite" button
6. Fill in the invitation form with a job and message
7. Send invitation
8. Log in as Account A
9. Go to Dashboard → Invitations

### Expected Results:

- ✅ Invitations section shows the invitation
- ✅ Job title, company, and recruiter name visible
- ✅ Status shows "Pending"
- ✅ "Accept" and "Decline" buttons present
- ✅ Can accept/decline invitation
- ✅ Status updates immediately after action

### Debug Commands:

```javascript
fetch("/api/candidate-dashboard/invitations", {
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
})
  .then((r) => r.json())
  .then(console.log);
```

---

## Test 5: Dashboard Home Overview

### Steps:

1. Log in as candidate
2. Go to Dashboard → Dashboard Home
3. Observe the overview cards

### Expected Results:

- ✅ Profile Completion card shows correct percentage (0-100%)
- ✅ Jobs Applied card shows correct count
- ✅ Saved Jobs card shows correct count
- ✅ Profile Views card shows count (if any recruiters viewed profile)
- ✅ Offers card shows count (if any offers)
- ✅ All numbers update when data changes

### Debug:

The overview data should update dynamically whenever:

- Profile is saved
- Job is applied to
- Job is saved
- Recruiter views profile
- Application status changes

---

## Test 6: Profile Completion Scoring

### Expected Scoring:

| Component                                        | Max %    | Requirement                        |
| ------------------------------------------------ | -------- | ---------------------------------- |
| Basic Info (name, email, phone, location, title) | 20%      | All 5 fields                       |
| Bio                                              | 5%       | Non-empty                          |
| Skills                                           | 20%      | At least 1 skill                   |
| Experience                                       | 20%      | At least 1 entry                   |
| Education                                        | 15%      | At least 1 entry                   |
| Resume                                           | 15%      | File uploaded                      |
| Certifications                                   | 5%       | At least 1 entry                   |
| Preferences                                      | 10%      | Salary + notice period + work mode |
| **TOTAL**                                        | **100%** | Complete profile                   |

### Test Cases:

- Only basic info → ~20%
- Basic + skills + experience → ~60%
- All filled → 100%

---

## Test 7: Activity Timeline

### Steps:

1. Go to Dashboard → Activity
2. Perform various actions (apply to job, save job, update profile)
3. Observe timeline

### Expected Results:

- ✅ Timeline shows recent activities
- ✅ Activities include: profile updated, job applied, job saved, etc.
- ✅ Timestamps are accurate
- ✅ Activities are sorted by recency

---

## Common Issues & Solutions

### Issue: Profile not saving

**Solution:**

- Check Network tab in DevTools for API errors
- Verify Authorization header has valid token
- Check server logs: `npm run dev` output
- Ensure MongoDB is running

### Issue: Profile completion stuck at 0%

**Solution:**

- Restart frontend: Stop and run `npm start`
- Clear browser cache and localStorage
- Verify server is running the latest code
- Check server logs for calculation errors

### Issue: Notifications not appearing

**Solution:**

- Verify recruiter is using a different account
- Wait a few seconds after action (may be async)
- Refresh the notifications page
- Check browser console for errors
- Verify CandidateNotification model exists in MongoDB

### Issue: Invitations not showing

**Solution:**

- Clear localStorage and log in again
- Verify User model has `invitations` field
- Check if invitation was actually created in database
- Verify both accounts are using correct roles (recruiter/jobseeker)

---

## Verification Checklist

Before considering fixes complete:

- [ ] Profile updates work end-to-end
- [ ] Profile completion calculates dynamically
- [ ] Application tracker shows applied jobs
- [ ] Applications trigger notifications
- [ ] Profile views are recorded
- [ ] Profile views trigger notifications
- [ ] Invitations can be created
- [ ] Invitations appear in dashboard
- [ ] Accept/Reject invitations work
- [ ] Dashboard home shows accurate overview
- [ ] No infinite loops or React warnings
- [ ] All API endpoints return proper data
- [ ] Database records are created correctly

---

## Performance Tips

1. **Dashboard loads slowly?**
   - Check Network tab for slow API responses
   - MongoDB may need indexing
   - Verify backend performance with: `time curl http://localhost:5000/health`

2. **Notifications delayed?**
   - Notifications are created async
   - Refresh notifications page if needed
   - Consider adding WebSocket for real-time in future

3. **Too many API calls?**
   - Initial load calls 9 endpoints in parallel
   - Acceptable for modern apps with good connection
   - Consider caching in future if needed

---

**Last Updated:** 5 March 2026
**Test Time:** ~15-20 minutes for full validation
