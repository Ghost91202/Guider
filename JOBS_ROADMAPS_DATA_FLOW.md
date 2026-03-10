# Jobs & Roadmaps Data Flow Guide

## Overview

The job aggregation and learning intelligence system has multiple layers where jobs and roadmaps data flows through the application.

---

## 📊 DATA FLOW ARCHITECTURE

```
Backend Services         API Endpoints              Frontend Components
━━━━━━━━━━━━━━━━━━   ━━━━━━━━━━━━━━━━━━         ━━━━━━━━━━━━━━━━━━
  1. Job Sources           1. GET /jobs            1. CareerIntelligenceDashboard
     (6 sources)              with filters            - Displays Grid of Jobs
                                                      - Search & Filter
  2. AggregatedJob         2. GET /roadmaps        2. JobList.js
     (MongoDB)                with filters            - Alternative Job Listing

  3. CareerRoadmap         3. POST /process-ai     3. JobRoadmaps.js
     (MongoDB)                (generates roadmaps)   - Hardcoded Roadmaps
                                                      (Not Using Real Data)
  4. AI Processing         4. GET /stats/          4. Learning Dashboard
     Service                  aggregation             - May not display jobs/roadmaps
```

---

## 🏢 WHERE JOBS ARE STORED & DISPLAYED

### Backend - Job Storage

**Collection:** `AggregatedJob` (MongoDB)

- **Location:** `/server/models/AggregatedJob.js`
- **Data Source:** 6 sources (NCS, UPSC, SSC, Greenhouse, Lever, Jooble)
- **Status:** ✅ 2 Sample jobs created (tested with curl)

**Key Fields:**

```json
{
  "jobId": "greenhouse-1772887062313-0",
  "title": "Frontend Engineer",
  "company": "Tech Startup",
  "location": "Bangalore",
  "salary": { "Min": 50000, "Max": 80000 },
  "skillsRequired": ["React", "JavaScript", "CSS"],
  "jobType": "private", // or "government"
  "source": "greenhouse",
  "category": "Frontend Development", // AI-extracted
  "experienceLevel": "senior", // AI-extracted
  "isActive": true,
  "isExpired": false,
  "viewCount": 0,
  "aiProcessedAt": "2026-03-07T12:38:04.873Z"
}
```

### Frontend - Job Display Locations

#### 1️⃣ **Career Intelligence Dashboard** ✅ (Primary - NEW)

- **File:** `/client/src/pages/CareerIntelligenceDashboard.js`
- **API Called:** `GET /api/jobs-aggregation/jobs`
- **Features:**
  - Search jobs with keyword, location, job type, skills, experience
  - Grid display with pagination (10 jobs per page)
  - "Analyze Skills" button → triggers skill gap analysis
  - "View Roadmap" button → generates roadmap for job
  - Responsive design with filters
- **Tab:** Jobs tab (first tab)
- **Route:** `/career-intelligence`

**Data Flow:**

```javascript
CareerIntelligenceDashboard
  → loadJobs()
    → jobAggregationAPI.searchJobs(filters)
      → axios GET `/api/jobs-aggregation/jobs?keyword=...&location=...`
        → Backend routes/jobAggregation.js
          → Query AggregatedJob collection
            → Returns: { jobs[], total, pages, page, limit }
```

#### 2️⃣ **Job List Page** (Alternative)

- **File:** `/client/src/pages/JobList.js`
- **Status:** ✅ Exists but uses different API
- **API Called:** Uses `apiGet()` from `/utils/api.js`
- **Features:** Search, filters, saved jobs, pagination

#### 3️⃣ **Candidate Jobs Page** (Alternative)

- **File:** `/client/src/pages/CandidateJobs.js`
- **Status:** ✅ Exists but may use different data source
- **Features:** Job search for candidates

---

## 🗺️ WHERE ROADMAPS ARE STORED & DISPLAYED

### Backend - Roadmap Storage

**Collection:** `CareerRoadmap` (MongoDB)

- **Location:** `/server/models/CareerRoadmap.js`
- **Status:** ⚠️ **EMPTY - Roadmaps not being generated!**
- **Fix Applied:** Modified `aiJobProcessingService.js` to generate roadmaps when processing jobs

**Expected Fields:**

```json
{
  "roadmapId": "roadmap-frontend-development-1772887...",
  "jobRole": "Frontend Development",
  "description": "Complete preparation guide for Frontend Development role",
  "skillsRequired": ["React", "JavaScript", "CSS", ...],
  "stages": [
    {
      "stageNumber": 1,
      "stageName": "Fundamentals",
      "description": "Learn core concepts for Frontend Development",
      "duration": 4,
      "skills": ["React", "JavaScript"],
      "learningResources": []
    },
    // ... stages 2-5
  ],
  "estimatedDuration": 20, // weeks
  "isPublic": true,
  "createdAt": "2026-03-07T...",
  "lastUpdated": "2026-03-07T..."
}
```

### Frontend - Roadmap Display Locations

#### 1️⃣ **Career Intelligence Dashboard** ✅ (Primary - NEW)

- **File:** `/client/src/pages/CareerIntelligenceDashboard.js`
- **Tab:** "Career Roadmaps" (second tab)
- **API Called:** `GET /api/jobs-aggregation/roadmaps`
- **Features:**
  - Search roadmaps by job role
  - Grid display showing role, duration, skills, stages
  - "View" button navigates to detail
- **Status:** ⚠️ Returns empty because CareerRoadmap collection is empty

**Data Flow:**

```javascript
CareerIntelligenceDashboard
  → loadRoadmaps()
    → jobAggregationAPI.getRoadmaps(filters)
      → axios GET `/api/jobs-aggregation/roadmaps?jobRole=...`
        → Backend routes/jobAggregation.js
          → Query CareerRoadmap.find({ isPublic: true })
            → Returns: { roadmaps[], total, pages, page, limit }
            → ⚠️ Currently EMPTY!
```

#### 2️⃣ **Job Roadmaps Page** (Existing - Hardcoded)

- **File:** `/client/src/pages/JobRoadmaps.js`
- **Status:** ✅ Works but uses **HARDCODED data**
- **Features:**
  - 5 pre-built roadmaps (Backend, Frontend, Full Stack, Data Science, DevOps)
  - Stage-by-stage learning paths
  - Skills, resources, challenges, progress tracking
- **Route:** `/job-roadmaps`
- **Issue:** Data is NOT from real job intelligence system
- **Data:** All hardcoded in component (not from API or database)

```javascript
const roadmaps = {
  backend: {
    name: 'Backend Developer',
    description: '30-day comprehensive backend development roadmap',
    stages: [
      {
        id: 1,
        name: 'Fundamentals',
        skills: ['Node.js Basics', 'Express Framework', ...],
        // ... hardcoded
      }
    ]
  },
  // ... more hardcoded roadmaps
}
```

#### 3️⃣ **Learning Dashboard Integration** (TBD)

- **Status:** ⚠️ May not be properly integrated
- **Issue:** Learning Dashboard likely showing generic roadmaps, not job-specific ones
- **Location:** `/client/src/context/LearningContext.js`

---

## 🔄 DATA GENERATION FLOW

### How Jobs Get Into Database

**Sequence:**

1. **Scheduler triggers** (every 6 hours)
2. `jobAggregationService.aggregateAllSources()` runs
3. Fetches from 6 sources (currently mock implementations)
4. Normalizes to common schema
5. Checks for duplicates (by sourceJobId and title+company+location)
6. Saves to `AggregatedJob` collection
7. **Result:** 2 test jobs saved ✅

### How Roadmaps SHOULD Get Generated

**Updated Sequence (FIXED):**

1. **Scheduler triggers** (every 12 hours)
2. `aiJobProcessingService.processAllJobsForAI()` runs
3. For each unprocessed job:
   - Extracts skills from description
   - Classifies job category (Frontend, Backend, etc.)
   - Determines experience level
   - Marks with `aiProcessedAt`
   - **NOW ALSO:** Calls `generateRoadmapForJob()`
4. `generateRoadmapForJob()` creates CareerRoadmap
5. Sets `isPublic: true` so it appears in `/roadmaps` endpoint
6. **Result:** Roadmaps saved to database ✅

**Fix Applied:** Modified lines 265-290 in `/server/utils/aiJobProcessingService.js`

---

## 📋 CURRENT STATUS

| Component              | Storage                     | Display                        | Data        | Status                      |
| ---------------------- | --------------------------- | ------------------------------ | ----------- | --------------------------- |
| **Jobs**               | AggregatedJob collection    | Career Dashboard, JobList      | 2 test jobs | ✅ Working                  |
| **Roadmaps**           | CareerRoadmap collection    | Career Dashboard, RoadmapsPage | Empty       | ⚠️ Fixed code, need restart |
| **Recommendations**    | AIRecommendation collection | Career Dashboard               | Empty       | ⏳ Pending                  |
| **Skill Gaps**         | SkillGapAnalysis collection | Career Dashboard               | Empty       | ⏳ Pending                  |
| **Hardcoded Roadmaps** | JobRoadmaps.js              | JobRoadmaps page               | Hardcoded   | ✅ Working (but fake data)  |

---

## 🔧 SERVICE LAYER (Frontend)

**File:** `/client/src/services/jobAggregationAPI.js`

Methods available:

```javascript
// Jobs
searchJobs(filters); // GET /jobs?keyword=...&location=...
getJobDetails(jobId); // GET /jobs/:jobId
getRecommendedJobs(limit); // GET /jobs/recommended

// Roadmaps
getRoadmaps(filters); // GET /roadmaps?jobRole=...
getRoadmapDetails(roadmapId); // GET /roadmaps/:roadmapId
getRoadmapForJob(jobId); // GET /jobs/:jobId/roadmap

// Skill Gaps
analyzeSkillGapForJob(jobId); // POST /jobs/:jobId/skill-gap
analyzeSkillGapForRole(role); // POST /roles/:role/skill-gap
getUserSkillGapAnalyses(); // GET /skill-gap/user

// Stats
getAggregationStats(); // GET /stats/aggregation
```

---

## 🎯 WHY LEARNING DASHBOARD ISN'T SHOWING CORRECT DATA

**Reasons:**

1. **Career Intelligence Dashboard is NEW** - Learning Dashboard wasn't updated to use it
2. **Roadmaps weren't being generated** - Now fixed
3. **Learning Dashboard likely has old hardcoded data** - Like JobRoadmaps.js

**Solutions:**

1. ✅ Generate roadmaps (DONE - code fixed)
2. Integrate Career Intelligence Dashboard into Learning Dashboard2. Restart server to trigger scheduler
3. Test endpoints manually with curl

---

## ✅ NEXT STEPS TO TEST

```bash
# 1. Restart server (triggers scheduler)
cd /Users/xom/Documents/Projects/Guider/server
npm run dev

# 2. Wait 10 seconds for scheduler to run

# 3. Test jobs endpoint
curl -s "http://localhost:5000/api/jobs-aggregation/jobs" \
  -H "Authorization: Bearer test" | jq '.'

# 4. Test roadmaps endpoint
curl -s "http://localhost:5000/api/jobs-aggregation/roadmaps" \
  -H "Authorization: Bearer test" | jq '.'

# 5. View in browser
# - Career Intelligence Dashboard: http://localhost:3000/career-intelligence
# - Job Roadmaps (hardcoded): http://localhost:3000/job-roadmaps
# - Learning Dashboard: http://localhost:3000/learning-dashboard
```

---

## 📝 SUMMARY

**Where Data is Displayed:**

| Page                          | Route                  | Real Data?   | Status                  |
| ----------------------------- | ---------------------- | ------------ | ----------------------- |
| Career Intelligence Dashboard | `/career-intelligence` | ✅ Yes       | New, pulls from APIs    |
| Job Roadmaps                  | `/job-roadmaps`        | ❌ Hardcoded | Shows fake data         |
| Job List                      | `/jobs`                | ✅ Yes       | Existing page           |
| Learning Dashboard            | `/learning-dashboard`  | ❌ Unknown   | Not properly integrated |

**Data Fix Applied:** Roadmaps will now be generated automatically when jobs are AI-processed. Restart the server to trigger the scheduler.
