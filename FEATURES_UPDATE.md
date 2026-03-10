# 🚀 Guider - Complete Feature Update

## Overview

This update adds multiple powerful features to the Guider job portal:

1. **Separated Search & Results Pages** - Cleaner UX for candidate search
2. **Job Tracker** - Candidates can track their applications
3. **Recruiter Management** - View applicants, send invites, rate candidates
4. **Candidate Profiles** - Detailed profiles with achievements and ratings
5. **Application Management** - Full workflow with status updates
6. **Seed Data** - Pre-populated test database with 30+ users and jobs

---

## 🎯 New Features

### 1. Separated Search & Results Pages

#### CandidateSearchPage (`/search-candidates`)

- **Search Filters Panel** with:
  - Keyword and Boolean search
  - Experience range slider
  - Salary range slider
  - Skills (mandatory/optional)
  - Work mode, notice period
  - Sorting options
- **Saved Searches** - Save complex searches for reuse
- **Quick Access** - One-click load previous searches

#### SearchResultsPage (`/search-results`)

- **Result Cards** showing:
  - Candidate name, title, company
  - Experience & salary
  - Top 5 skills with tags
  - Professional links (LinkedIn, GitHub, Portfolio)
  - Work mode badges
- **Pagination** - Navigate through large result sets
- **View Profile** - See full candidate details
- **Back to Search** - Easy navigation

### 2. Job Tracker (`/job-tracker`)

For **Job Seeker Candidates**:

- **Application Stats Dashboard**
  - Total applications
  - Shortlisted count
  - Interview count
  - Offer count

- **Application Cards** (Expandable):
  - Job title, company, status
  - Applied date
  - Current status badge

- **Expanded Details**:
  - Complete activity timeline
  - Interview details (date, type, notes)
  - Offer details (salary, terms)
  - Recruiter feedback & comments
  - Ability to rate company/job
  - Withdraw application option

- **Timeline View** showing:
  - Application submitted
  - Reviewed
  - Shortlisted
  - Interview scheduled
  - Offer extended
  - Status changes

### 3. Recruiter Management Features

#### Application Management

- **View Applicants** - `/api/applications/recruiter/applicants`
  - All applicants for recruiter's jobs
  - Filter by status
  - Sorted by most recent

- **Update Status** - `/api/applications/recruiter/application/:id/status`
  - Change status: applied → reviewed → shortlisted → interview → offer/rejected
  - Add notes to status changes

- **Send Invites** - `/api/applications/recruiter/application/:id/send-invite`
  - Schedule interviews
  - Add interview message
  - Select interview type (phone, video, in-person, panel)

- **Rate Candidates** - `/api/applications/recruiter/application/:id/rate`
  - 1-5 star rating
  - Add comments
  - Stored in recruiter comments array

#### Recruiter Stats

- `/api/applications/recruiter/stats`
  - Total jobs posted
  - Total applications received
  - Breakdown by status
  - Invites sent count
  - Interviews scheduled count

### 4. Candidate Profile Page (`/candidate-profile/:candidateId`)

**For Recruiters to View Detailed Candidate Info:**

- **Header Section**:
  - Profile picture
  - Name, title, bio
  - Email & phone
  - Social links (LinkedIn, GitHub, Portfolio)
  - Average rating badge

- **Key Stats**:
  - Years of experience
  - Total skills count
  - Profile completeness %
  - Work mode preference

- **Skills & Expertise**:
  - Each skill with:
    - Years of experience
    - Proficiency level (Beginner → Expert)
    - Visual proficiency bar

- **Education**:
  - Degree, field of study
  - School name
  - Graduation year

- **Work Experience**:
  - Company, position
  - Start/end dates
  - Description

- **Certifications & Achievements**:
  - Certification name & issuer
  - Link to credential
  - Organized by category

- **Availability Section**:
  - Notice period
  - Actively looking status
  - Willing to relocate

- **Preferences**:
  - Work mode
  - Preferred locations
  - Industry preferences

- **Salary Expectations**

- **Rating History**:
  - All recruiter ratings for this candidate
  - Comments from previous interactions

- **Rate Candidate Button**:
  - Add 1-5 star rating
  - Leave feedback comments

---

## 🗄️ Database Schema Updates

### Application Model

```javascript
{
  jobSeekerId: ObjectId,          // Reference to User (jobseeker)
  jobId: ObjectId,                // Reference to Job
  recruiterId: ObjectId,          // Reference to User (recruiter)

  // Status tracking
  status: String,                 // 'applied', 'reviewed', 'shortlisted', 'interview', 'offer', 'rejected', 'withdrawn'
  appliedAt: Date,
  coverLetter: String,
  resumeUsed: String,

  // Interview tracking
  inviteSent: Boolean,
  inviteSentAt: Date,
  inviteMessage: String,
  interviewScheduled: Boolean,
  interviewDate: Date,
  interviewType: String,          // 'phone', 'video', 'in-person', 'panel'
  interviewNotes: String,

  // Offer tracking
  offerExtended: Boolean,
  offerDate: Date,
  salary: Number,
  offerDetails: String,

  // Ratings & Reviews
  recruiterRating: Number,        // 1-5
  recruiterComments: [{
    author: ObjectId,
    text: String,
    rating: Number,
    createdAt: Date
  }],
  candidateRating: Number,        // 1-5
  candidateComments: String,

  // Activity log
  lastUpdated: Date,
  statusUpdatedAt: Date,
  activities: [{
    action: String,
    timestamp: Date,
    details: String
  }]
}
```

---

## 🔌 API Endpoints

### Job Seeker Endpoints

#### Get My Applications

```
GET /api/applications/my-applications
Headers: Authorization: Bearer <token>
Response: [ Application ] (sorted by newest first)
```

#### Get Application Details

```
GET /api/applications/application/:applicationId
Headers: Authorization: Bearer <token>
Response: Application (populated with job, recruiter info)
```

#### Rate Job/Company

```
PUT /api/applications/application/:applicationId/rate
Headers: Authorization: Bearer <token>
Body: { rating: 1-5, comments: String }
Response: { message, application }
```

#### Withdraw Application

```
PUT /api/applications/application/:applicationId/withdraw
Headers: Authorization: Bearer <token>
Response: { message, application }
```

---

### Recruiter Endpoints

#### Get All Applicants

```
GET /api/applications/recruiter/applicants
Headers: Authorization: Bearer <token>
Response: [ Application ] with jobSeeker details populated
```

#### Get Job Applicants

```
GET /api/applications/recruiter/job/:jobId/applicants
Headers: Authorization: Bearer <token>
Response: [ Application ] for specific job
```

#### View Candidate Profile

```
GET /api/applications/recruiter/candidate/:candidateId
Headers: Authorization: Bearer <token>
Response: { candidate: User, ratings: [ Application with ratings ] }
```

#### Update Application Status

```
PUT /api/applications/recruiter/application/:applicationId/status
Headers: Authorization: Bearer <token>
Body: { status: String, notes: String }
Response: { message, application }
```

#### Send Interview Invite

```
POST /api/applications/recruiter/application/:applicationId/send-invite
Headers: Authorization: Bearer <token>
Body: { message: String, interviewDate: Date, interviewType: String }
Response: { message, application }
```

#### Rate Candidate

```
POST /api/applications/recruiter/application/:applicationId/rate
Headers: Authorization: Bearer <token>
Body: { rating: 1-5, comment: String }
Response: { message, application }
```

#### Get Recruiter Stats

```
GET /api/applications/recruiter/stats
Headers: Authorization: Bearer <token>
Response: {
  totalJobs: Number,
  totalApplications: Number,
  applicationsByStatus: { applied, reviewed, shortlisted, interview, offer, rejected },
  invitesSent: Number,
  interviewsScheduled: Number
}
```

---

## 🧪 Testing with Seed Data

### Generate Test Data

```bash
cd server
npm run seed
```

This creates:

- **4 companies** with realistic profiles
- **3 recruiters** with different companies
- **15 job seeker candidates** with detailed profiles:
  - Skills with experience levels
  - Education history
  - Work preferences
  - Certifications
  - Expected salaries
  - Profile pictures (via gravatar)
- **20 job postings** with varied requirements
- **30 applications** with different statuses:
  - Some applied
  - Some in review
  - Some shortlisted
  - Some with interviews
  - Some with offers

### Test Credentials

**Recruiter:**

```
Email: sarah.recruiter@techcorp.example.com
Password: Password123
Company: TechCorp Solutions
Location: San Francisco, CA
```

**Candidate:**

```
Email: candidate1@example.com
Password: Password123
Experience: Various (see seed output)
```

---

## 📱 Frontend Components

### New Pages

1. **CandidateSearchPage.js** (500 lines)
   - Tabbed filter interface
   - Boolean search support
   - Saved searches
   - Filter persistence

2. **SearchResultsPage.js** (400 lines)
   - Result grid layout
   - Pagination controls
   - Candidate cards
   - Profile navigation

3. **JobTrackerPage.js** (600 lines)
   - Application timeline
   - Status tracking
   - Interview details
   - Company ratings

4. **CandidateProfilePage.js** (700 lines)
   - Full candidate info
   - Achievements display
   - Rating system
   - Recruiter feedback

### Updated Components

- **Layout.js** - Added "My Applications" link for job seekers
- **App.js** - New routes for all features

---

## 🎨 UI/UX Improvements

- **Responsive Design**
  - Mobile-first approach
  - Tablet optimization
  - Desktop full-width layouts

- **Visual Indicators**
  - Status badges with colors
  - Progress bars for skills
  - Rating stars (1-5)
  - Icons for actions

- **User Feedback**
  - Loading states
  - Success/error alerts
  - Timeline visualization
  - Card expansion animations

- **Navigation**
  - Back buttons on detail pages
  - Breadcrumbs where needed
  - Clear call-to-action buttons

---

## 🔒 Security & Validation

- **JWT Authentication** on all endpoints
- **Role-based Access Control**
  - Only recruiters can access recruiter features
  - Only candidates can see their own applications
  - Only job owners can view applicants
- **Input Validation** on all API endpoints
- **Error Handling** with meaningful messages

---

## 📊 Performance Optimizations

- **Database Indexing**
  - Applications indexed by jobSeekerId, recruiterId, status
  - Efficient pagination with limits
  - Populated queries for minimal DB calls

- **Frontend Optimizations**
  - Pagination (10 results per page)
  - Lazy loading of details
  - Efficient state management
  - Memoized components where needed

---

## 🚀 Getting Started

### Start Backend

```bash
cd server
npm install
npm run seed          # Generate test data
npm start             # Start server on port 5000
```

### Start Frontend

```bash
cd client
npm install
npm start             # Start on port 3000
```

### Login & Test

1. **As a Recruiter:**
   - Login with email: `sarah.recruiter@techcorp.example.com`
   - Password: `Password123`
   - Visit `/search-candidates` to find candidates
   - View `/recruiter` for dashboard

2. **As a Job Seeker:**
   - Login with email: `candidate1@example.com`
   - Password: `Password123`
   - Visit `/job-tracker` to see applications
   - Browse `/jobs` to apply

---

## 📝 Next Steps

**Phase 2 Features (Future):**

- [ ] Resume upload & parsing
- [ ] Bulk candidate import
- [ ] Email notifications
- [ ] Interview scheduling integration
- [ ] Video interview recording
- [ ] Candidate messaging
- [ ] Email templates for invites
- [ ] Analytics dashboard
- [ ] Export to PDF/CSV
- [ ] Calendar integration

---

## 🐛 Known Limitations

1. Resume content is manually populated (no file parsing yet)
2. Interview recordings not implemented
3. Email notifications not yet active
4. File storage uses URLs (should use S3/cloud storage)

---

## 📞 Support

For issues or questions, check:

- SETUP.md for configuration
- API endpoints documentation
- Seed data script for database structure

---

**Version:** 2.0.0 (with Application Management)
**Last Updated:** March 4, 2026
