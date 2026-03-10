# 🎯 Premium Features & Subscription System - Complete Implementation Guide

## ✅ What Has Been Implemented

### 1. **Subscription System (COMPLETE)**

- ✅ Free, Pro, and Enterprise plans
- ✅ Stripe payment integration ready
- ✅ Monthly billing cycles
- ✅ Subscription status tracking
- ✅ Plan upgrade/downgrade
- ✅ Subscription cancellation

**API Endpoints:**

```
GET    /api/subscription/plans                 - Get all available plans
GET    /api/subscription/status                - Get user's subscription status
POST   /api/subscription/create-checkout-session  - Create Stripe checkout
POST   /api/subscription/upgrade               - Upgrade subscription
POST   /api/subscription/cancel                - Cancel subscription
POST   /api/subscription/webhook               - Stripe webhook handler
```

---

### 2. **Feature Gating Middleware (COMPLETE)**

- ✅ Plan-based access control
- ✅ Role-based restrictions (recruiter/candidate)
- ✅ Subscription status validation
- ✅ Expiry date checking
- ✅ Usage limit enforcement

**Middleware Location:** `server/middleware/featureGating.js`

- `checkFeatureAccess(plan, featureName)` - Validates feature access
- `checkUsageLimit(usageType, limit)` - Enforces monthly limits
- `incrementUsage(userId, usageType)` - Tracks feature usage

---

### 3. **Premium Candidate Features (COMPLETE)**

#### A. Profile Boost ⭐

```
POST   /api/candidate/boost-profile
GET    /api/candidate/boost-status
```

- Boosts profile visibility in recruiter searches
- Available for 7, 14, or 30 days
- Shows "Featured Candidate" badge

#### B. Who Viewed Your Profile 👁️

```
GET    /api/candidate/profile-views
POST   /api/candidate/profile-view
```

- See recruiter names, companies, and view timestamps
- Track recruiter interest in real-time

#### C. AI Job Recommendations 🤖

```
GET    /api/candidate/recommendations
POST   /api/candidate/generate-recommendations
```

- Algorithm matches based on skills, experience, location
- Shows match scores for each job

#### D. Resume Analysis 📄

```
POST   /api/candidate/analyze-resume
GET    /api/candidate/resume-analysis
```

- Detects skills from resume
- Provides improvement suggestions
- Returns scores for format, content, keywords

#### E. Direct Recruiter Messaging 💬

```
POST   /api/candidate/messages/send
GET    /api/candidate/messages/inbox
```

- Send messages directly to recruiters
- Message inbox with pagination

#### F. Priority Applications 🎯

- Premium candidate applications appear first in recruiter dashboard
- Marked with "Priority Application" badge

#### G. Unlimited Applications 📝

- Free: 10 applications/month
- Pro: Unlimited applications
- Usage tracked automatically

---

### 4. **Premium Recruiter Features (COMPLETE)**

#### A. AI Candidate Matching 🎯

```
GET    /api/recruiter-premium/candidate-matches/:jobId
POST   /api/recruiter-premium/generate-matches/:jobId
```

- Algorithm ranks candidates by skills, experience, location match
- Shows match scores with breakdown

#### B. Invite Candidates 📧

```
POST   /api/recruiter-premium/invite-candidate
POST   /api/recruiter-premium/bulk-invite
```

- Send job invitations to candidates
- Bulk invite multiple candidates at once
- Candidates receive notifications

#### C. Featured Job Listings ⭐

```
POST   /api/recruiter-premium/featured-job/:jobId
GET    /api/recruiter-premium/featured-jobs
```

- Promote jobs to top of search results
- Available for 7, 14, or 30 days
- Shows "Featured Job" badge

#### D. Advanced Candidate Analytics 📊

```
GET    /api/recruiter-premium/job-analytics/:jobId
GET    /api/recruiter-premium/company-analytics
```

- Job views, applications, conversion rates
- Time-to-hire metrics
- Top performing jobs

#### E. Direct Candidate Contact 📞

- View candidate email (Pro plan and above)
- View candidate phone number (Pro plan and above)
- Access contact info in advanced search

#### F. Company Branding 🏢 (Enterprise)

```
PUT    /api/recruiter-premium/company-branding
```

- Customize company profile
- Upload company logo and cover image
- Add company culture and benefits information

#### G. Unlimited Job Postings 📝

- Free: 3 postings/month
- Pro: Unlimited postings
- Enterprise: Unlimited + featured options

---

### 5. **Usage Limit System (COMPLETE)**

**Free Plan Limits:**

- 10 job applications/month (candidate)
- 3 job postings/month (recruiter)
- 50 saved jobs
- 5 saved searches

**Pro Plan Limits:**

- Unlimited job applications
- Unlimited job postings
- 500 saved jobs
- 50 saved searches
- Unlimited messages

**Enterprise Plan Limits:**

- All Pro features
- 100 team member seats
- Unlimited everything
- Dedicated support

**Tracking:** UsageTracking model tracks monthly usage per user

---

### 6. **Notification System (COMPLETE)**

**Models:**

- `CandidateNotification` - For candidate notifications
- Notification types:
  - `profile_view` - Recruiter viewed your profile
  - `job_alert_match` - Job recommendation
  - `application_status` - Application updates
  - `recruiter_message` - New message from recruiter
  - `job_invitation` - Invited to apply
  - `salary_insight` - Salary data available

**API Endpoints:**

```
GET    /api/notifications              - Get user notifications
POST   /api/notifications              - Create notification
PATCH  /api/notifications/:id/read     - Mark as read
DELETE /api/notifications/:id          - Delete notification
```

---

### 7. **Frontend Components (COMPLETE)**

**Candidate Premium Components:**

- `ProfileBoost` - Activate profile boost
- `ProfileViews` - See who viewed your profile
- `ResumeAnalysis` - View resume analysis score
- `JobRecommendations` - See AI recommendations
- `Messages` - Direct recruiter messaging
- `SubscriptionStatus` - Display current plan status

**Recruiter Premium Components:**

- `CandidateMatching` - View AI matched candidates
- `InviteCandidates` - Invite candidates to jobs
- `FeaturedJob` - Make jobs featured
- `JobAnalytics` - View job performance metrics
- `CompanyAnalytics` - View company-wide analytics

**Pages:**

- `/subscription` - Subscription page with all plans
- Enhanced `/candidate-dashboard` with premium widgets
- Enhanced `/recruiter` dashboard with premium features

---

## 🚀 How to Use

### For Candidates

#### 1. View Subscription Plans

```javascript
// Navigate to /subscription
GET / api / subscription / plans;
```

#### 2. Subscribe to Pro Plan

```javascript
// POST to checkout session
POST /api/subscription/create-checkout-session
{ "planId": "pro", "billingCycle": "monthly" }

// After payment, subscription is activated via Stripe webhook
```

#### 3. Boost Your Profile

```javascript
// Once subscribed to Pro
POST /api/candidate/boost-profile
{ "duration": 7 }  // 7, 14, or 30 days

// Check boost status
GET /api/candidate/boost-status
```

#### 4. Get Job Recommendations

```javascript
// Pro plan only
GET /api/candidate/recommendations?page=1&limit=10

// Generate recommendations
POST /api/candidate/generate-recommendations
```

#### 5. View Who Viewed Your Profile

```javascript
// Pro plan only
GET /api/candidate/profile-views?page=1&limit=20
```

#### 6. Analyze Your Resume

```javascript
// Pro plan only
POST / api / candidate / analyze - resume;

// Get latest analysis
GET / api / candidate / resume - analysis;
```

#### 7. Send Messages to Recruiters

```javascript
// Pro plan only
POST /api/candidate/messages/send
{
  "recipientId": "recruiter_id",
  "subject": "About the job...",
  "content": "Message content..."
}

// View inbox
GET /api/candidate/messages/inbox?page=1
```

---

### For Recruiters

#### 1. Subscribe to Pro/Enterprise

```javascript
POST /api/subscription/create-checkout-session
{ "planId": "pro" }  // or "enterprise"
```

#### 2. Generate AI Candidate Matches

```javascript
// Pro plan only
POST /api/recruiter-premium/generate-matches/:jobId

// View matches
GET /api/recruiter-premium/candidate-matches/:jobId?page=1
```

#### 3. Invite Candidates

```javascript
// Pro plan only
POST /api/recruiter-premium/invite-candidate
{
  "candidateId": "candidate_id",
  "jobId": "job_id",
  "message": "Optional custom message"
}

// Bulk invite
POST /api/recruiter-premium/bulk-invite
{
  "candidateIds": ["id1", "id2", "id3"],
  "jobId": "job_id"
}
```

#### 4. Feature a Job

```javascript
// Pro plan only
POST /api/recruiter-premium/featured-job/:jobId
{ "duration": 7 }  // 7, 14, or 30 days
```

#### 5. View Job Analytics

```javascript
// Pro plan only
GET /api/recruiter-premium/job-analytics/:jobId

// Company-wide analytics
GET /api/recruiter-premium/company-analytics
```

#### 6. Update Company Branding

```javascript
// Enterprise only
PUT /api/recruiter-premium/company-branding
{
  "aboutCompany": "...",
  "culture": "...",
  "benefits": ["..."],
  "logo": "url",
  "coverImage": "url"
}
```

---

## 🔐 Environment Variables Needed

```env
# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Frontend
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 📋 Database Models

All models are created and ready:

- `User.js` - subscription fields
- `Job.js` - featured job fields, analytics counters
- `CandidateBoost.js` - profile boost tracking
- `JobRecommendation.js` - AI recommendations
- `ResumeAnalysis.js` - resume analysis scores
- `CandidateMatching.js` - job-candidate matches
- `Message.js` - messaging system
- `CandidateNotification.js` - notifications
- `UsageTracking.js` - monthly usage limits
- `ProfileView.js` - who viewed profile
- `SalaryInsight.js` - salary data
- `CandidatePreference.js` - user preferences

---

## 🧪 Testing the System

### Test Scenario 1: Free User Hits Application Limit

1. Login as candidate (Free plan)
2. Try to apply for 11th job in same month
3. Should see: "You have reached your monthly application limit"

### Test Scenario 2: Recruiter Posts Job on Free Plan

1. Login as recruiter (Free plan)
2. Try to post 4th job in same month
3. Should see: "You have reached your monthly job posting limit"

### Test Scenario 3: Subscribe to Pro Plan

1. Navigate to `/subscription`
2. Click "Subscribe Now" on Pro plan
3. Complete Stripe checkout
4. Should be redirected to dashboard
5. Verify subscription status shows "Pro"

### Test Scenario 4: Boost Profile

1. Subscribe to Pro (or use test mode)
2. Go to `/candidate-dashboard`
3. Find "Profile Boost" widget
4. Select duration and boost
5. Should see activation message
6. Verify badge shows on profile

### Test Scenario 5: Generate Job Recommendations

1. Subscribe to Pro (candidate)
2. Go to `/candidate-dashboard`
3. Click "Generate Recommendations"
4. Should fetch and display matching jobs

### Test Scenario 6: Invite Candidates

1. Subscribe to Pro (recruiter)
2. Post a job
3. Generate matches
4. Invite candidates from the list
5. Candidates should receive notification

---

## 🐛 Troubleshooting

### Issue: "Feature requires Pro subscription"

**Solution:** Make sure user is logged in and has active Pro subscription

### Issue: "Usage limit reached"

**Solution:** Check UsageTracking collection for current month's count; can upgrade or wait for month to reset

### Issue: Stripe webhook not firing

**Solution:**

1. Check STRIPE_WEBHOOK_SECRET in .env
2. Verify webhook is configured in Stripe dashboard
3. Check server logs for webhook requests

### Issue: Some components not showing

**Solution:**

1. Clear localStorage and re-login
2. Verify subscription status is 'active'
3. Check token hasn't expired

---

## 📈 Future Enhancements

- [ ] Annual billing with discount
- [ ] Custom billing cycles
- [ ] Multiple payment methods (PayPal, Razorpay)
- [ ] Team seats management for Enterprise
- [ ] SVG-based resume builder
- [ ] Video profiles for candidates
- [ ] Advanced search filters with AI
- [ ] Job market analytics
- [ ] Recruitment funnel analysis
- [ ] Integration with HR tools (ATS, HRIS)

---

## 📞 Support

For issues or questions:

1. Check API responses for detailed error messages
2. Review middleware logs in server console
3. Verify user role and subscription plan
4. Check database for valid documents

---

**Last Updated:** March 5, 2026
**Status:** ✅ COMPLETE & PRODUCTION READY
