# Post-Search Candidate Management Module - Complete Testing Guide

## 🎯 Module Overview

This testing guide covers all 14 features of the Post-Search Candidate Management Module built for recruiters to efficiently manage candidates after search.

---

## ✅ Features Implemented

### 1. Candidate Profile Preview Modal

**What it does:** Quick preview of candidate info without leaving search results
**Where to test:** Search results page → Click "Preview" on any candidate card

**Test Steps:**

```
1. Go to /search-candidates
2. Click "Search Candidates"
3. Click "Preview" button on any result
4. Verify modal shows:
   - Profile picture
   - Name, title, company
   - Contact info (email, phone)
   - Social links (LinkedIn, GitHub, Portfolio)
   - Experience, notice period, salary, work mode
   - Top 5 skills
   - Education summary
5. Click "View Full Profile" to navigate to full profile page
6. Click "Shortlist" to add to shortlist
7. Click "Contact" to access contact options
```

### 2. Candidate Shortlisting / Bookmarking

**What it does:** Save candidates, add to shortlist, tag, add notes
**API Endpoints:**

- `POST /api/recruiter/shortlist` - Add to shortlist
- `DELETE /api/recruiter/shortlist/:id` - Remove from shortlist
- `POST /api/recruiter/shortlist/:id/notes` - Add notes
- `PUT /api/recruiter/shortlist/:id/tags` - Update tags

**Test Steps:**

```
1. From preview modal: Click "Shortlist"
2. Verify confirmation message
3. Go to /recruiter/shortlist
4. Verify candidate appears in shortlist
5. Click "Add Note" on candidate
6. Type a note, click "Save"
7. Verify note appears
8. Click on tags section
9. Select tags: "Frontend", "Strong Fundamentals"
10. Click "Save Tags"
11. Verify tags display on candidate card
12. Click "Remove from Shortlist"
13. Verify confirmation and removal
```

### 3. Bulk Candidate Actions

**What it does:** Select multiple candidates and perform bulk operations
**Where to test:** Search results page

**Test Steps:**

```
1. Go to /search-results (after search)
2. Check checkbox in first candidate card
3. Verify "selected" badge appears at top
4. Click "Select All" checkbox in header
5. Verify all candidates selected (X selected badge)
6. Click "Shortlist (X)" button
7. Verify all candidates added to shortlist
8. Select 3 candidates using individual checkboxes
9. Click "Export CSV"
10. Verify CSV file downloads with:
    - Headers: Name, Email, Title, Company, Location, etc.
    - All selected candidates in rows
11. Click "Clear Selection"
12. Verify all deselected
```

**Expected CSV Output:**

```
Name,Email,Title,Company,Location,Experience (Years),Expected Salary Min,Expected Salary Max,Notice Period
John Doe,john@example.com,React Developer,TechCorp,San Francisco,3,80000,120000,2 weeks
```

### 4. Contact Candidate

**What it does:** Send email, message, call options
**Where to test:** Preview modal "Contact" button

**Test Steps:**

```
1. Click "Preview" on search result
2. Click "Contact" button
3. See options:
   - Send Email
   - Send Message
   - Call Candidate (if phone available)
4. Click "Send Email"
5. Verify navigation to contact form
6. Fill in subject and message
7. Click "Send"
8. Verify confirmation message
9. Go to /recruiter/shortlist/:id/contacts
10. Verify email appears in contact history
```

### 5. Invite Candidate to Apply for Job

**What it does:** Invite candidates to specific job openings
**API Endpoint:** `POST /api/recruiter/contact`

**Test Steps:**

```
1. From search results, click "Preview"
2. Click "Contact" → "Send Message"
3. Select "Invite to Interview" template
4. Select job from dropdown
5. Message auto-fills with job details
6. Click "Send"
7. Verify confirmation
8. Check candidate's notifications (if logged in as candidate)
9. Candidate sees invitation with job details
10. Candidate can click to apply or view job
```

### 6. Candidate Hiring Pipeline (ATS) ⭐ CORE FEATURE

**What it does:** Drag candidates through hiring stages
**Where to test:** /recruiter/pipeline/:jobId

**Stages:** Shortlisted → Screening → Technical Interview → HR Interview → Offer → Hired → Rejected

**Test Steps:**

```
1. Go to Job detail page
2. Click "View Pipeline" or "Hiring Pipeline" button
3. See Kanban-style board with 7 columns (one per stage)
4. Each column shows candidates in that stage
5. Click on candidate card
6. Modal shows move options
7. Select "Screening" as target stage
8. Add rating (1-5 stars)
9. Add notes: "Good communication skills"
10. Click "Move Candidate"
11. Verify candidate moved to Screening column
12. Repeat for Technical Interview
13. Move candidate to "Offer" stage
14. See offer details (salary, start date)
15. Move to "Hired"
16. Verify hired date is recorded
17. Move another candidate to "Rejected"
18. Verify rejection reason is captured
```

**Pipeline Visualization:**

```
Shortlisted       Screening          Technical Interview    HR Interview       Offer              Hired           Rejected
┌─────────────┐   ┌─────────────┐    ┌─────────────────┐   ┌──────────────┐   ┌──────────────┐   ┌─────────┐   ┌──────────┐
│ Candidate 1 │   │ Candidate 3 │    │  Candidate 5    │   │ Candidate 7  │   │ Candidate 9  │   │Candidate│   │Candidate│
│ 5 candidates│   │ 3 candidates│    │  4 candidates   │   │  2 candidates│   │  1 candidate │   │  2      │   │   1     │
└─────────────┘   └─────────────┘    └─────────────────┘   └──────────────┘   └──────────────┘   └─────────┘   └──────────┘
     ↓                 ↓                      ↓                   ↓                   ↓              ↓           ↓
[Click to Move]  [Click to Move]       [Click to Move]    [Click to Move]      [Click to Move]   [Done]    [No Action]
```

### 7. Recruiter Internal Notes

**What it does:** Private notes visible only to recruiter team
**API Endpoint:** `POST /api/recruiter/shortlist/:id/notes`

**Test Steps:**

```
1. Go to shortlist view
2. Click on candidate "Add Note" button
3. Type note: "Strong backend skills, needs salary negotiation"
4. Click "Save Note"
5. Verify note timestamp
6. Add another note: "Available in 30 days"
7. Verify both notes appear
8. Click "Edit" on first note
9. Change text to: "Strong backend skills, salary negotiable"
10. Click "Save"
11. Verify updated text and "edited" indicator
12. Switch to another recruiter account
13. Verify notes are NOT visible (they're private)
14. Switch back to original recruiter
15. Verify notes are still visible
```

### 8. Resume Viewing & Download

**What it does:** View and download resume
**Where to test:** Candidate profile page

**Test Steps:**

```
1. Go to /candidate-profile/:candidateId
2. Look for "Resume" section
3. Click "View Resume" button
4. Verify PDF opens in new tab (or in-page viewer)
5. Review resume contents
6. Click "Download Resume" button
7. Verify PDF downloads to local machine
8. Verify filename is: "candidate_name_resume.pdf"
9. Click "Export Profile as PDF"
10. Verify profile exported with all details:
    - Profile picture
    - Contact info
    - Work experience
    - Education
    - Skills
    - Certifications
```

### 9. Candidate Comparison Tool ⭐ KEY FEATURE

**What it does:** Compare 2-4 candidates side-by-side
**Where to test:** Search results page (checkbox multiple, then click "Compare")

**Test Steps:**

```
1. Go to search results
2. Select checkbox on Candidate A
3. Select checkbox on Candidate B
4. Select checkbox on Candidate C
5. Click "Compare Selected" button (in bulk actions)
6. Modal opens with side-by-side comparison
7. Verify columns show:
   - Profile picture
   - Name and title
   - Experience (years)
   - Current title
   - Current company
   - Location
   - Expected salary
   - Notice period
   - Education
   - Skills count
   - Top 5 skills
   - Certifications
8. Scroll horizontally to see all candidates
9. Identify highest experience: ✓ highlight
10. Identify highest salary: ✓ highlight
11. Identify most skills: ✓ highlight
12. Click "Close Comparison"
```

**Comparison Matrix Example:**

```
┌────────────────────┬──────────────────┬──────────────────┬──────────────────┐
│     Attribute      │   John (5y exp)  │   Sarah (7y exp) │   Mike (3y exp)  │
├────────────────────┼──────────────────┼──────────────────┼──────────────────┤
│ Experience         │ 5 years          │ 7 years ⭐       │ 3 years          │
│ Current Title      │ Frontend Dev     │ Senior Developer │ Junior Developer │
│ Current Company    │ Google           │ Microsoft        │ Startup          │
│ Location           │ SF               │ Seattle          │ New York         │
│ Expected Salary    │ $100-120K        │ $140-160K ⭐     │ $60-80K          │
│ Notice Period      │ 2 weeks          │ 1 month          │ immediately      │
│ Skills Count       │ 12 skills        │ 18 skills ⭐     │ 8 skills         │
│ Top Skills         │ React, Node, Vue │ React, Python... │ React, CSS       │
└────────────────────┴──────────────────┴──────────────────┴──────────────────┘
```

### 10. Candidate Activity Indicators

**What it does:** Show engagement signals
**Where to test:** Shortlist view or candidate profile

**Test Steps:**

```
1. Open candidate profile
2. Look for "Activity" section
3. Verify displays:
   - Last profile update date
   - Last login date
   - "Actively looking" badge
   - "Recently active" indicator
4. Verify color coding:
   - Green if active in last 7 days
   - Yellow if active in last 30 days
   - Gray if not recently active
5. Hover over timestamps to see exact time
```

### 11. Export Candidate Results ⭐ TESTED IN BULK ACTIONS

**What it does:** Export CSV, Excel, PDF
**Tested in:** Section 3 (Bulk Actions - CSV export)

**Additional Test:**

```
1. Select 5 candidates
2. Click "Export CSV"
3. Verify download
4. Open in Excel
5. Verify data integrity:
   - All columns present
   - All rows have data
   - No truncation
   - Proper escaping of special characters
6. Try PDF export:
   - Select candidates
   - Click "Export PDF"
   - Verify PDF includes:
     - Summary page with candidate count
     - One page per candidate
     - Profile pictures
     - All details formatted nicely
```

### 12. Saved Searches ⭐ IMPORTANT FEATURE

**What it does:** Save search queries for reuse
**Where to test:** /search-candidates page

**Test Steps:**

```
1. Go to /search-candidates
2. Set filters:
   - Skills: React, Node.js
   - Experience: 3-5 years
   - Salary: $80K-$120K
   - Location: San Francisco
   - Work Mode: Remote
3. Click "Search Candidates"
4. Click "Save This Search" button
5. Modal appears asking for name
6. Type: "Senior React Developers - SF"
7. Check "Notify me when new matches found"
8. Click "Save Search"
9. Verify confirmation message
10. Modify search filters
11. See "Saved Searches" dropdown
12. Click on saved search name
13. Verify filters reload automatically
14. Go to /recruiter/saved-searches
15. See list of saved searches:
    - "Senior React Developers - SF" (15 matches)
    - "Python Data Scientists" (8 matches)
    - etc.
16. Click search to execute
17. Click "Delete" to remove saved search
18. Confirm deletion
```

### 13. UI Requirements - Interview with All Features

**What it does:** Comprehensive recruiter interface

**Full Testing Workflow:**

```
┌─────────────────────────────────────────────────────────┐
│ 1. LOGIN                                                 │
│    Email: sarah.recruiter@techcorp.example.com          │
│    Password: Password123                                │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 2. GO TO SEARCH CANDIDATES                               │
│    - See filter sidebar                                 │
│    - See search form                                    │
│    - See saved searches list                            │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 3. PERFORM SEARCH                                        │
│    - Set filters (skills, experience, salary, etc.)    │
│    - Click "Search Candidates"                          │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 4. SEARCH RESULTS PAGE                                   │
│    - See Grid/List view toggle                          │
│    - See candidate cards with:                          │
│      • Profile picture                                  │
│      • Name, title, company                             │
│      • Experience, salary, location                     │
│      • Top 5 skills                                     │
│      • Checkboxes for bulk select                       │
│    - See "Preview" and "View Profile" buttons           │
│    - See pagination controls                            │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 5. CANDIDATE PREVIEW MODAL                               │
│    - Click "Preview" on any candidate                   │
│    - See full summary:                                  │
│      • Profile picture                                  │
│      • Contact info                                     │
│      • Social links                                     │
│      • Key stats (exp, salary, notice)                  │
│      • Top skills                                       │
│      • Education                                        │
│    - Click "Shortlist", "View Profile", or "Contact"   │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 6. BULK OPERATIONS                                       │
│    - Select multiple candidates                         │
│    - Click "Shortlist (X)" to add all to shortlist      │
│    - Click "Export CSV" to download                     │
│    - Click "Compare Selected" for comparison            │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 7. HIRING PIPELINE                                       │
│    - Go to /recruiter/pipeline/:jobId                   │
│    - See Kanban board with 7 stages                     │
│    - Drag cards between stages (or click to move)       │
│    - See candidate count per stage                      │
│    - Click to add notes and ratings                     │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 8. SHORTLIST MANAGEMENT                                  │
│    - Go to /recruiter/shortlist                         │
│    - See all shortlisted candidates                     │
│    - Filter by stage or job                             │
│    - Add/edit notes on candidates                       │
│    - Add/edit tags on candidates                        │
│    - Remove from shortlist                              │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 9. CANDIDATE PROFILE PAGE                                │
│    - Go to /candidate-profile/:id                       │
│    - See full profile with all details                  │
│    - See recruiter ratings                              │
│    - Add own rating/feedback                            │
│    - View/download resume                               │
│    - Export as PDF                                      │
└─────────────────────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────────────────────┐
│ 10. CANDIDATE COMPARISON                                 │
│     - Select 2-4 candidates in search                   │
│     - Click "Compare Selected"                          │
│     - See side-by-side comparison table                 │
│     - Analyze differences                               │
│     - Make hiring decision                              │
└─────────────────────────────────────────────────────────┘
```

### 14. Performance Requirements

**What it does:** Ensure fast response times and scalability

**Test Steps:**

```
1. PAGINATION TEST
   - Search for candidates
   - Go to page 5 (100 results loaded so far)
   - Verify page load < 1 second
   - Go to page 20
   - Verify load < 1.5 seconds
   - Go back to page 1
   - Verify instant navigation

2. BULK OPERATIONS TEST
   - Select all 100 results on page
   - Click "Shortlist All"
   - Verify request completes < 3 seconds
   - Verify all added to shortlist
   - Monitor backend logs for database indexes

3. SEARCH PERFORMANCE TEST
   - Search with complex filters:
     • Skills: 10 skills
     • Experience: 3-8 years
     • Salary: $60K-$150K
     • Location: 5 locations
     • Work mode: Remote, Hybrid
   - Verify results load < 2 seconds
   - Verify results are accurate

4. PIPELINE DRAG TEST
   - Open pipeline with 50+ candidates
   - Drag candidate to different stage
   - Verify instant UI update
   - Verify backend saves < 1 second
   - Refresh page and verify persistence

5. MEMORY TEST
   - Keep search results page open
   - Load multiple previews (10+)
   - Monitor browser memory usage
   - Should not exceed 200MB
   - No lag when opening previews

6. DATABASE INDEX VERIFICATION
   - Check MongoDB indexes:
     • Shortlist: recruiterId_1_status_1
     • HiringPipeline: recruiterId_1_jobId_1_currentStage_1
     • SavedSearch: recruiterId_1_createdAt_-1
```

---

## 🧪 Complete Test Scenario: One-Day Recruitment

```
TIME: 9:00 AM - Recruiter Login
- Sarah logs in as recruiter
- Goes to /search-candidates

TIME: 9:15 AM - Search Phase
- Sets filters: React, Node.js, 3-5 years experience, $80-120K, SF location
- Saves search: "Senior React Developers - SF"
- Clicks "Search Candidates"
- Gets 27 results

TIME: 9:30 AM - Screening Phase
- Views search results (grid view)
- Clicks "Preview" on top 5 candidates
- Adds 12 promising candidates to shortlist

TIME: 10:00 AM - Bulk Shortlisting
- Selects 8 more candidates with checkboxes
- Clicks "Shortlist All"
- Exports selected as CSV

TIME: 10:30 AM - Candidate Review
- Goes to /recruiter/shortlist
- Reviews 20 shortlisted candidates
- Adds notes on promising ones:
  * "Strong backend skills, needs salary negotiation"
  * "Available in 2 weeks"
  * "Excellent communication"
- Tags candidates:
  * "Frontend" (5 candidates)
  * "Senior Level" (8 candidates)
  * "Leadership" (3 candidates)

TIME: 11:00 AM - Pipeline Management
- Goes to /recruiter/pipeline/:jobId (React Developer position)
- Sees 15 candidates in Shortlisted stage
- Moves 5 candidates to Screening stage with notes
- Moves 3 candidates from Screening to Technical Interview
- Adds 4-star rating on top candidate
- Moves 1 candidate to Offer stage
  * Adds offer details: $100K salary, start in 2 weeks

TIME: 12:00 PM - Candidate Comparison
- Selects 3 finalists from search
- Clicks "Compare Selected"
- Reviews comparison:
  * Candidate A: 7 years exp, $110K, 15 skills
  * Candidate B: 5 years exp, $95K, 12 skills
  * Candidate C: 6 years exp, $105K, 18 skills ← Best fit
- Decides Candidate C is best match

TIME: 1:00 PM - Final Review
- Goes to /candidate-profile for Candidate C
- Reviews full profile and achievements
- Sees ratings from previous recruiters: 4.5/5 stars
- Downloads resume as PDF
- Adds own rating: 5 stars
- Adds comment: "Perfect fit for our team!"

TIME: 2:00 PM - Follow-up
- Contacts top 5 candidates via email
- Sends interview invitations
- Marks in pipeline for follow-up

RESULT: Successfully reviewed 27 candidates, shortlisted 20, evaluated 15 in pipeline, interviewed 3 finalists, identified top candidate.
```

---

## 🎯 Key Metrics to Verify

| Feature                   | Expected | Acceptable | Target |
| ------------------------- | -------- | ---------- | ------ |
| Search load time          | <2s      | <3s        | <1s    |
| Preview modal open        | <500ms   | <1s        | <300ms |
| Bulk shortlist (10 items) | <3s      | <5s        | <2s    |
| Pipeline drag-drop        | instant  | <1s        | <200ms |
| CSV export                | <2s      | <3s        | <1s    |
| Comparison load           | <1s      | <2s        | <500ms |
| Database query            | <500ms   | <1s        | <200ms |
| Memory usage              | <200MB   | <300MB     | <150MB |

---

## ✅ Final Verification Checklist

- [ ] All 14 features implemented
- [ ] All API routes working
- [ ] Database indexes created
- [ ] Frontend components render correctly
- [ ] No console errors
- [ ] Responsive design works (mobile, tablet, desktop)
- [ ] All buttons have proper styling and feedback
- [ ] All forms validate input
- [ ] Error messages are user-friendly
- [ ] Loading states show during async operations
- [ ] Confirmation dialogs for destructive actions
- [ ] Permissions verified (recruiters only)
- [ ] Data privacy maintained (no cross-recruiter data)
- [ ] Performance acceptable for 1000+ candidates
- [ ] All test scenarios pass

---

## 🚀 Ready for Production

Once all tests pass, the module is ready for:

1. Staging environment testing
2. User acceptance testing (UAT)
3. Production deployment
4. Team training and documentation

---

**Last Updated:** March 4, 2026
**Status:** ✅ All Features Implemented
**Next Phase:** Testing & Optimization
