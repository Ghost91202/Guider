# Migration Checklist

## Overview

This document tracks the migration of files from the old scattered structure to the new modular architecture.

---

## Phase 1: Setup ✅ COMPLETE

- [x] Create modular directory structure (client)
- [x] Create modular directory structure (server)
- [x] Create jsconfig.json with path aliases
- [x] Create module index files
- [x] Create module README files
- [x] Create implementation guides

---

## Phase 2: Frontend/Client Migration

### 2.1 Auth Module Files

#### Status: ⏳ IN PROGRESS

**Pages to move:**

- [ ] `pages/Login.js` → `modules/auth/pages/LoginPage.jsx`
- [ ] `pages/Register.js` → `modules/auth/pages/RegisterPage.jsx`
- [ ] `pages/ProfileSetup.js` → `modules/auth/pages/ProfileSetupPage.jsx`
- [ ] `pages/Unauthorized.js` → `modules/auth/pages/UnauthorizedPage.jsx`

**Components to move:**

- [ ] `components/ProtectedRoute.js` → `modules/auth/components/ProtectedRoute.jsx`
- [ ] `components/RequireAuth.js` → `modules/auth/components/RequireAuth.jsx`

**Services to create:**

- [ ] Create `modules/auth/services/authService.js` with auth API calls

**Hooks to create:**

- [ ] Create `modules/auth/hooks/useAuth.js`

**Update imports in:**

- [ ] App.js
- [ ] All files that import from auth module

---

### 2.2 Learning Dashboard Module Files

#### Status: ⏳ PENDING

**Components to move:**

- [ ] `pages/LearningDashboard.js` → `modules/learning-dashboard/pages/LearningDashboardPage.jsx`
- [ ] `pages/LearningHome.js` → `modules/learning-dashboard/components/LearningHome.jsx`
- [ ] `pages/CodingPractice.js` → `modules/learning-dashboard/components/CodingPractice.jsx`
- [ ] `pages/InterviewPrep.js` → `modules/learning-dashboard/components/InterviewPrep.jsx`
- [ ] `pages/MockInterviews.js` → `modules/learning-dashboard/components/MockInterviews.jsx`
- [ ] `pages/JobRoadmaps.js` → `modules/learning-dashboard/components/JobRoadmaps.jsx`
- [ ] `pages/Leaderboard.js` → `modules/learning-dashboard/components/Leaderboard.jsx`
- [ ] `pages/PerformanceTracker.js` → `modules/learning-dashboard/components/PerformanceTracker.jsx`
- [ ] `pages/DailyChallenge.js` → `modules/learning-dashboard/components/DailyChallenge.jsx`
- [ ] `pages/SkillGapAnalyzer.js` → `modules/learning-dashboard/components/SkillGapAnalyzer.jsx`
- [ ] `pages/CareerRoadmapBuilder.js` → `modules/learning-dashboard/components/CareerRoadmapBuilder.jsx`
- [ ] `pages/InterviewQuestionLibrary.js` → `modules/learning-dashboard/components/InterviewQuestionLibrary.jsx`

**Wrapper components to move:**

- [ ] `pages/CodingPracticeWrapper.js` → `modules/learning-dashboard/pages/PracticeSessionPage.jsx`
- [ ] `pages/InterviewQuestionsWrapper.js` → `modules/learning-dashboard/pages/InterviewPrepPage.jsx`
- [ ] `pages/MockInterviewsWrapper.js` → Update reference
- [ ] `pages/JobRoadmapsWrapper.js` → Update reference
- [ ] `pages/PerformanceTrackerWrapper.js` → Update reference
- [ ] `pages/LeaderboardWrapper.js` → Update reference
- [ ] `pages/DailyChallengesWrapper.js` → Update reference
- [ ] `pages/StudyPlanWrapper.js` → Update reference
- [ ] `pages/LearningSettingsWrapper.js` → Update reference

**Services:**

- [ ] Move `services/learningAPI.js` → `modules/learning-dashboard/services/learningApi.js`
- [ ] Create service files for each learning feature

**Hooks:**

- [ ] Create `modules/learning-dashboard/hooks/useLearningProgress.js`
- [ ] Create `modules/learning-dashboard/hooks/useCodingChallenge.js`
- [ ] Create `modules/learning-dashboard/hooks/useRoadmapData.js`

**Related files:**

- [ ] `pages/CareerIntelligenceDashboard.js` → research where this belongs
- [ ] `pages/AvailableRoadmaps.js` → organize
- [ ] `pages/AdvancedRoadmapBuilder.js` → organize
- [ ] `pages/AdvancedCareerRoadmapBuilder.js` → organize
- [ ] `pages/ExperienceRoadmapView.js` → organize
- [ ] `pages/CareerRoadmapsGuide.js` → organize
- [ ] `pages/CodingPracticeGuide.js` → organize
- [ ] `pages/InterviewPrepGuide.js` → organize

---

### 2.3 Recruiter Module Files

#### Status: ⏳ PENDING

**Pages:**

- [ ] `pages/ATSDashboard.js` → `modules/recruiter/pages/RecruiterDashboardPage.jsx`
- [ ] `pages/RecruiterDashboard.js` → `modules/recruiter/components/RecruiterDashboard.jsx`
- [ ] `pages/AdvancedCandidateSearch.js` → `modules/recruiter/components/CandidateSearch.jsx`
- [ ] `pages/CandidateSearchPage.js` → `modules/recruiter/pages/CandidateSearchPage.jsx`
- [ ] `pages/JobApplicantsPage.js` → `modules/recruiter/components/JobApplicants.jsx`
- [ ] `pages/JobApplicantsPageRoute.js` → Update/remove

**ATS Components:**

- [ ] `pages/ATS/CandidateDetail.js` → `modules/recruiter/components/CandidateDetail.jsx`
- [ ] `pages/ATS/MyInvites.js` → `modules/recruiter/components/MyInvites.jsx`
- [ ] `pages/ATS/SavedCandidates.js` → `modules/recruiter/components/SavedCandidates.jsx`
- [ ] All other files in `pages/ATS/` → organize into recruiter module

**Components:**

- [ ] `components/ATS/` → move all to `modules/recruiter/components/`
- [ ] `components/HiringPipelineATS.js` → `modules/recruiter/components/HiringPipeline.jsx`
- [ ] `components/CandidatePageWrapper.js` → Update reference
- [ ] `components/CandidatePreviewDrawer.js` → Move or leave in shared
- [ ] `components/CandidatePreviewModal.js` → Move or leave in shared
- [ ] `components/CandidateComparison.js` → Move to recruiter module

**Services:**

- [ ] Create `modules/recruiter/services/recruiterApi.js`
- [ ] Create `modules/recruiter/services/candidateSearchService.js`
- [ ] Create `modules/recruiter/services/jobPostingService.js`
- [ ] Create `modules/recruiter/services/applicationService.js`

**Hooks:**

- [ ] Create `modules/recruiter/hooks/useRecruiterDashboard.js`
- [ ] Create `modules/recruiter/hooks/useCandidateSearch.js`
- [ ] Create `modules/recruiter/hooks/useApplications.js`

---

### 2.4 Job Dashboard Module Files

#### Status: ⏳ PENDING

**Pages:**

- [ ] `pages/JobDashboard.js` → `modules/job-dashboard/pages/JobDashboardPage.jsx`
- [ ] `pages/CandidateJobs.js` → `modules/job-dashboard/pages/JobDashboardPage.jsx` OR `CandidateJobsPage.jsx`
- [ ] `pages/JobList.js` → `modules/job-dashboard/components/JobList.jsx`
- [ ] `pages/JobDetail.js` → `modules/job-dashboard/components/JobDetail.jsx`
- [ ] `pages/JobDetailsPage.js` → `modules/job-dashboard/pages/JobDetailPage.jsx`
- [ ] `pages/JobTrackerPage.js` → `modules/job-dashboard/pages/ApplicationsPage.jsx`

**Components:**

- [ ] `components/JobCard.js` → `modules/job-dashboard/components/JobCard.jsx`
- [ ] `components/RecommendedJobsSection.js` → `modules/job-dashboard/components/RecommendedJobsSection.jsx`
- [ ] `components/JobMatchNotifications.js` → Move or leave in shared

**Services:**

- [ ] Create `modules/job-dashboard/services/jobApi.js`
- [ ] Create `modules/job-dashboard/services/applicationService.js`
- [ ] Create `modules/job-dashboard/services/jobSearchService.js`

**Hooks:**

- [ ] Create `modules/job-dashboard/hooks/useJobSearch.js`
- [ ] Create `modules/job-dashboard/hooks/useApplications.js`
- [ ] Create `modules/job-dashboard/hooks/useSavedJobs.js`

---

### 2.5 Profile Module Files

#### Status: ⏳ PENDING

**Pages:**

- [ ] `pages/Profile.js` → `modules/profile/pages/ProfilePage.jsx`
- [ ] `pages/CandidateProfilePage.js` → `modules/profile/pages/CandidateProfilePage.jsx`

**Components:**

- [ ] `pages/Candidates.js` - Research purpose
- [ ] `components/ProfileCard.js` → `modules/profile/components/ProfileCard.jsx`

**Services:**

- [ ] Create `modules/profile/services/profileService.js`

**Hooks:**

- [ ] Create `modules/profile/hooks/useProfile.js`

---

### 2.6 Shared Components

#### Status: ⏳ PENDING

**Core shared components to move:**

- [ ] `components/Navbar.js` → `shared/components/Navbar.jsx`
- [ ] `components/Sidebar.js` → `shared/components/Sidebar.jsx`
- [ ] `components/Footer.js` → `shared/components/Footer.jsx`
- [ ] `components/Layout.js` → `shared/layouts/MainLayout.jsx`
- [ ] `components/MainContainer.js` → Keep or merge with layout
- [ ] `components/ErrorBoundary.js` → `shared/components/ErrorBoundary.jsx`
- [ ] `components/ConnectionStatus.js` → `shared/components/ConnectionStatus.jsx`
- [ ] `components/Toast.js` → `shared/components/Toast.jsx`
- [ ] `components/Badge.js` → `shared/components/Badge.jsx`
- [ ] `components/Header.js` → `shared/components/Header.jsx`
- [ ] `components/TrialAlert.js` → `shared/components/TrialAlert.jsx`
- [ ] `components/TrialStatusCard.js` → `shared/components/TrialStatusCard.jsx`

**Utility components:**

- [ ] `components/AIAssistant.js` → Determine module
- [ ] `components/NodeEditorPanel.js` → learning-dashboard or shared
- [ ] `components/RoadmapCanvasEditor.js` → learning-dashboard
- [ ] `components/RoadmapVisualizations.js` → learning-dashboard
- [ ] `components/PremiumFeatures/` → shared or determine module
- [ ] `components/ExperienceRoadmap.js` → learning-dashboard

---

### 2.7 Shared Layouts

#### Status: ⏳ PENDING

- [ ] `components/LearningDashboardLayout.js` → `shared/layouts/LearningDashboardLayout.jsx`
- [ ] `components/ATSLayout.js` → `shared/layouts/RecruiterLayout.jsx`

**New layouts to create:**

- [ ] `shared/layouts/MainLayout.jsx` (from Layout.js)
- [ ] `shared/layouts/AuthLayout.jsx`
- [ ] `shared/layouts/BlankLayout.jsx`
- [ ] `shared/layouts/DashboardLayout.jsx`

---

### 2.8 Shared Utilities

#### Status: ⏳ PENDING

**Organize existing utils:**

- [ ] `utils/api.js` → `shared/utils/api.js` (or keep and reference)
- [ ] Create `shared/utils/validators.js`
- [ ] Create `shared/utils/helpers.js`
- [ ] Create `shared/utils/constants.js`
- [ ] Create `shared/utils/logger.js`

**Organize existing hooks:**

- [ ] `hooks/useRedux.js` → `shared/hooks/useRedux.js`
- [ ] `hooks/useTrialNotifications.js` → `shared/hooks/useTrialNotifications.js`
- [ ] Create `shared/hooks/useAuth.js`
- [ ] Create `shared/hooks/useToast.js`
- [ ] Create `shared/hooks/useAPI.js`

---

### 2.9 Other Pages

#### Status: ⏳ PENDING

**Pages to categorize:**

- [ ] `pages/Dashboard.js` → Keep or refactor (might route to module dashboards)
- [ ] `pages/DashboardSelection.js` → Keep in main or move
- [ ] `pages/LandingPage.js` → Keep in root or create public module
- [ ] `pages/Landing.js` → Keep or remove duplicate
- [ ] `pages/About.js` → Keep in root pages
- [ ] `pages/Contact.js` → Keep in root pages
- [ ] `pages/PrivacyPolicy.js` → Keep in root pages
- [ ] `pages/TermsOfService.js` → Keep in root pages
- [ ] `pages/NotFound.js` → Move to `shared/components/NotFound.jsx`
- [ ] `pages/SearchResultsPage.js` → Determine module
- [ ] `pages/SearchResultsPageAdvanced.js` → Determine module
- [ ] `pages/Resources.js` → Determine module
- [ ] `pages/CareerTips.js` → Determine module
- [ ] `pages/ResumeGuide.js` → Determine module
- [ ] `pages/SalaryGuide.js` → Determine module
- [ ] `pages/CompaniesList.js` → Determine module
- [ ] `pages/CompanyPage.js` → Determine module
- [ ] `pages/SubscriptionPage.js` → Create subscription module or shared

---

### 2.10 App.js Update

#### Status: ⏳ PENDING

- [ ] Update all imports to use new module paths
- [ ] Update route definitions to use new module components
- [ ] Add path aliases usage
- [ ] Remove old import paths
- [ ] Test all routes still work

---

## Phase 3: Backend/Server Migration

### 3.1 Organize Existing Routes

#### Status: ⏳ PENDING

**Routes to organize:**

- [ ] `routes/auth.js` → `modules/auth/auth.routes.js`
- [ ] `routes/users.js` → Split between auth and profile modules OR keep in users module
- [ ] `routes/learning.js` → `modules/learning/learning.routes.js`
- [ ] `routes/ats.js` → `modules/recruiter/recruiter.routes.js`
- [ ] `routes/candidateSearch.js` → `modules/recruiter/candidateSearch.routes.js` OR `modules/candidates/search.routes.js`
- [ ] `routes/jobs.js` → `modules/jobs/jobs.routes.js`
- [ ] `routes/applications.js` → `modules/applications/applications.routes.js`
- [ ] `routes/profile.js` → `modules/candidates/candidates.routes.js` OR profile module
- [ ] `routes/candidateDashboard.js` → `modules/candidates/dashboard.routes.js`
- [ ] `routes/recruiterDashboard.js` → `modules/recruiter/dashboard.routes.js`
- [ ] `routes/subscription.js` → Create subscription module or shared
- [ ] `routes/trial.js` → Create trial module or shared
- [ ] `routes/notifications.js` → `services/notification.service.js`
- [ ] `routes/companies.js` → Create companies module
- [ ] Other routes...

---

### 3.2 Create Module Controllers

#### Status: ⏳ PENDING

For each route file, create a corresponding controller:

- [ ] `modules/auth/auth.controller.js`
- [ ] `modules/learning/learning.controller.js`
- [ ] `modules/recruiter/recruiter.controller.js`
- [ ] `modules/jobs/jobs.controller.js`
- [ ] `modules/applications/applications.controller.js`
- [ ] `modules/candidates/candidates.controller.js`
- [ ] etc.

---

### 3.3 Create Module Services

#### Status: ⏳ PENDING

- [ ] `modules/auth/auth.service.js`
- [ ] `modules/learning/learning.service.js`
- [ ] `modules/recruiter/recruiter.service.js`
- [ ] `modules/jobs/jobs.service.js`
- [ ] `modules/applications/applications.service.js`
- [ ] `modules/candidates/candidates.service.js`

---

### 3.4 Organize Models by Module

#### Status: ⏳ PENDING

**Current models location:** `server/models/`

Move models to respective modules or create module.model.js files:

- [ ] User model → `modules/auth/` or `modules/candidates/`
- [ ] Job model → `modules/jobs/jobs.model.js`
- [ ] Application model → `modules/applications/applications.model.js`
- [ ] Company model → Create companies module
- [ ] Interview model → `modules/learning/` or separate module
- [ ] CodingChallenge model → `modules/learning/`
- [ ] Other models → categorize

---

### 3.5 Middleware Organization

#### Status: ⏳ PENDING

- [ ] Move auth middleware to `shared/middleware/auth.middleware.js`
- [ ] Create `shared/middleware/errorHandler.middleware.js`
- [ ] Create `shared/middleware/validation.middleware.js`
- [ ] Create `shared/middleware/corsHandler.middleware.js`

---

### 3.6 Update Main App File

#### Status: ⏳ PENDING

- [ ] Update `src/app.js` or `app.js` to import from modules
- [ ] Remove old route imports
- [ ] Add all module routes to app
- [ ] Test all endpoints still work

---

## Phase 4: Cleanup & Documentation

### 4.1 Remove Old Structures

#### Status: ⏳ PENDING

- [ ] Archive old `pages/` directory (keep for reference if needed)
- [ ] Archive old `components/` directory structure
- [ ] Archive old `routes/` directory structure (keep for reference)
- [ ] Clean up any duplicate files

---

### 4.2 Update Documentation

#### Status: ⏳ PENDING

- [ ] Update README.md with new structure
- [ ] Update setup instructions
- [ ] Update contribution guidelines
- [ ] Update API documentation
- [ ] Create module-specific docs

---

### 4.3 Testing

#### Status: ⏳ PENDING

- [ ] Run all frontend tests
- [ ] Run all backend tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Manual testing of all features

---

### 4.4 Performance Audit

#### Status: ⏳ PENDING

- [ ] Check bundle size
- [ ] Check load times
- [ ] Check API response times
- [ ] Check for unused dependencies

---

## Summary Status

| Phase             | Status         | Progress |
| ----------------- | -------------- | -------- |
| Phase 1: Setup    | ✅ COMPLETE    | 100%     |
| Phase 2: Frontend | ⏳ IN PROGRESS | 0%       |
| Phase 3: Backend  | ⏳ PENDING     | 0%       |
| Phase 4: Cleanup  | ⏳ PENDING     | 0%       |

---

## Notes

- Each completed item should be committed separately
- Run tests after each major section
- Keep old code available during transition
- Update imports incrementally
- Test frequently to catch issues early

---

Last Updated: March 8, 2026
