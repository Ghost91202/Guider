# Quick Testing & Integration Guide

## Quick Start - Testing the New Features

### Prerequisites

- Backend running on port 5000 (`npm run dev` from `/server`)
- Frontend running on port 3000 (`npm start` from `/client`)
- MongoDB running with sample data
- Logged in as a jobseeker user

### What You Can Test Right Now

#### 1. My Profile (`/my-profile`)

**What**: Complete candidate profile with all professional sections

**How to Test**:

```bash
# 1. Login as jobseeker
# 2. Navigate to: http://localhost:3000/my-profile
# 3. Add your first skill:
#    - Skill: React
#    - Proficiency: Advanced
#    - Years: 3
# 4. Click "Add Skill"
# 5. Verify skill appears in list
# 6. Click delete button next to skill
# 7. Verify skill is removed
```

**Expected Outcomes**:

- ✅ Profile loads with completion bar (should show ~0%)
- ✅ Skills tab shows add form and empty skills list
- ✅ Adding skill updates list instantly
- ✅ Deleting skill removes from list
- ✅ Basic info tab saves name, email, phone, role, experience, salary
- ✅ Completion bar updates as you fill sections

**API Calls Being Made**:

```javascript
GET / api / candidate -
  profile / // Load profile
    GET /
    api /
    candidate -
  profile / completion; // Get completion %
POST / api / candidate - profile / skills; // Add skill
DELETE / api / candidate - profile / skills / React; // Delete skill
```

#### 2. Learning Module Detail (`/learning/module/:moduleId`)

**What**: View detailed information about a single learning module with content, resources, and reviews

**How to Test**:

```bash
# 1. Go to Learning Dashboard: http://localhost:3000/learning-dashboard
# 2. Click on any module card
# 3. You should see:
#    - Module title, description, difficulty badge
#    - Statistics (rating, enrollers, duration)
#    - "Enroll Now" button
#    - Three tabs: Overview, Content, Reviews
# 4. Click each tab to see content:
#    - Overview: prerequisites, topics, resources
#    - Content: full course content, quizzes
#    - Reviews: user reviews with ratings
# 5. Click back button to return to dashboard
```

**Expected Outcomes**:

- ✅ Module detail page loads with all data
- ✅ Difficulty badge color matches (beginner=green, advanced=red, etc.)
- ✅ Video embeds properly (if YouTube URL present)
- ✅ Resources section shows links
- ✅ Reviews display with star ratings
- ✅ Back button works
- ✅ Enroll button toggles state

**API Call Being Made**:

```javascript
GET /api/learning-modules/modules/:moduleId
```

#### 3. Recommended Jobs (`/recommended-jobs`)

**What**: View AI-matched job recommendations with detailed match scores

**How to Test**:

```bash
# 1. First: Go to /my-profile and add some skills
#    - Add: React, Node.js, JavaScript
#    - Add some experience
# 2. Then: Navigate to http://localhost:3000/recommended-jobs
# 3. You should see:
#    - List of jobs with match scores
#    - Large circular badges showing match % (green/amber/red)
#    - 5 columns below each job: Skills%, Exp%, Location%, Salary%, Type%
#    - Green badges showing matched skills
# 4. Adjust the "Minimum Match Score" slider
#    - Move to 80%: should show only high matches
#    - Move to 50%: should show more jobs
# 5. Click "View" button on any job
#    - Should navigate to /jobs/<jobId>
```

**Expected Outcomes**:

- ✅ Jobs load with match scores
- ✅ Match score circle color-codes correctly
- ✅ Minimum score slider updates jobs in real-time
- ✅ Match breakdown shows correct percentages
- ✅ Matched skills badges appear
- ✅ View button navigates to job detail
- ✅ Pagination works (Previous/Next buttons)

**API Calls Being Made**:

```javascript
GET /api/job-matching/recommendations?page=1&limit=10&minScore=70
POST /api/job-matching/trigger-matching  // When clicking Refresh button
```

---

## How the Components Connect

```
[User completes MyProfile]
        ↓
[Profile saved in CandidateProfile collection]
        ↓
[Click "Recommended Jobs" in navbar or visit /recommended-jobs]
        ↓
[Frontend calls GET /api/job-matching/recommendations]
        ↓
[Backend matches user's skills/exp/location against available jobs]
        ↓
[Returns top matches with breakdown (Skills: 85%, Exp: 90%, etc.)]
        ↓
[RecommendedJobs component displays with color-coded scores]
        ↓
[User clicks "View" on job → Navigate to /jobs/:jobId]
```

---

## Checking if Backend is Ready

The backend APIs need to be running. Test them:

```bash
# In a terminal, from /server directory:
npm run dev

# You should see:
# Server running on port 5000
# MongoDB connected
```

Then test endpoints with curl:

```bash
# Test learning modules
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/learning-modules/modules?limit=5

# Test candidate profile
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/candidate-profile/

# Test job recommendations
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:5000/api/job-matching/recommendations?minScore=70
```

---

## Common Issues & Fixes

### Issue: "Profile not loading"

**Cause**: Backend not running or token invalid

**Fix**:

```bash
# 1. Check backend is running
curl http://localhost:5000/health  # Should return 200

# 2. Check token is valid in localStorage
# In browser console:
console.log(localStorage.getItem('token'))

# 3. Verify user role is 'jobseeker'
console.log(JSON.parse(localStorage.getItem('user')))
```

### Issue: "No jobs showing in recommendations"

**Cause**:

- Profile completion too low (matching needs data)
- No jobs in database
- Match score threshold too high

**Fix**:

```bash
# 1. Complete your profile first
# - Add skills (required for skill matching)
# - Add experience (required for experience matching)
# - Set expected salary (helps with salary matching)

# 2. Check if jobs exist in database
# MongoDB shell:
use guider
db.jobs.find().limit(5)

# 3. Lower the match score slider to see more jobs
# (From 70% down to 50% or lower)
```

### Issue: "Module detail page shows empty"

**Cause**: Module ID in URL is invalid

**Fix**:

```bash
# 1. Go back to /learning-dashboard
# 2. Click on a module card to navigate properly
# 3. Check URL shows valid MongoDB ObjectId
# Example: /learning/module/507f1f77bcf86cd799439011
```

---

## Integration with Navbar (TODO)

Once frontend components are working, update Navbar to include:

```jsx
// Add these links to your Navbar component:

<Link to="/my-profile">My Profile</Link>
<Link to="/learning-dashboard">Learning</Link>
<Link to="/recommended-jobs">Recommended Jobs</Link>
```

---

## Sample Test Data

If you need to test with sample data, run this in MongoDB:

```javascript
// Add sample job with required fields for matching
db.jobs.insertOne({
  title: "Senior React Developer",
  company: "TechCorp",
  description: "Build amazing UIs",
  requiredSkills: ["React", "JavaScript", "Node.js", "GraphQL"],
  minExperience: 3,
  locations: ["San Francisco", "Remote"],
  jobType: "Full-time",
  salaryRange: { min: 120, max: 150 },
  status: "open",
  createdAt: new Date(),
});

// Add sample learning modules
db.learningmodules.insertOne({
  title: "Advanced React Patterns",
  description: "Master advanced React patterns and techniques",
  category: "Frontend Development",
  difficulty: "advanced",
  tags: ["React", "JavaScript", "Frontend"],
  content: "# React Patterns\n\nLearn advanced patterns...",
  videoUrl: "https://www.youtube.com/embed/V-QO-KJVSn8",
  duration: 120,
  enrolledCount: 342,
  completedCount: 89,
  rating: 4.8,
  isPublished: true,
});
```

---

## Next Steps After Testing

Once basic testing passes:

1. **Add Navbar Links**: Update navbar to include new pages
2. **Test End-to-End**:
   - Complete profile → Get recommendations → View job
3. **Set Up Auto-Apply**:
   - In My Profile, enable auto-apply with 80% threshold
   - Test with manual trigger button
4. **Email Integration**: Connect with email service to notify on auto-applies
5. **Analytics**: Add tracking for profile views, skill searches, recommendations viewed

---

## Performance Baseline

Expected response times (test from network tab in DevTools):

| Endpoint                               | Expected Time | Max Acceptable |
| -------------------------------------- | ------------- | -------------- |
| GET /candidate-profile                 | 50-100ms      | 200ms          |
| GET /learning-modules                  | 100-150ms     | 300ms          |
| GET /job-matching/recommendations      | 200-500ms     | 1000ms         |
| POST /candidate-profile (update skill) | 50-100ms      | 200ms          |
| POST /job-matching/trigger-matching    | 500-2000ms    | 5000ms         |

If slower, check:

- Database connection
- Number of jobs in database (matching scales with this)
- Server CPU usage

---

## Files Ready for Testing

✅ **Components Created**:

- `/client/src/pages/MyProfile.js` - 625 lines
- `/client/src/pages/Learning/LearningModuleDetail.js` - 430 lines
- `/client/src/pages/RecommendedJobs.js` - 390 lines (previously created)

✅ **Routes Added**:

- `/my-profile` - Protected (jobseeker only)
- `/learning/module/:moduleId` - Protected (jobseeker only)
- `/recommended-jobs` - Protected (jobseeker only)

✅ **Backend Ready** (from previous session):

- Learning modules API
- Candidate profile API
- Job matching API
- Auto-apply API
- All with proper authentication

---

## Verification Checklist

- [ ] Can navigate to `/my-profile`
- [ ] Can add/edit/delete skills
- [ ] Can add/edit/delete experience
- [ ] Can see completion percentage increase
- [ ] Can navigate to learning modules
- [ ] Can see module details, content, reviews
- [ ] Can navigate to recommended jobs
- [ ] Can adjust match score slider
- [ ] Can see match breakdown (5 factors)
- [ ] Can click View and go to job detail
- [ ] All API calls show in Network tab
- [ ] No errors in browser console
- [ ] Forms validate before submission
- [ ] Toast messages appear for success/errors
- [ ] Mobile layout works (test at 375px width)

Once all these pass, the platform refactor is fully integrated! 🎉
