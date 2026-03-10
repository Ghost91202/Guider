# Project Refactoring Guide: Modular Architecture

## Overview

This document outlines the complete restructuring of the Guider project into a clean, scalable, modular architecture organized by features rather than file types.

---

## New Architecture

### Client-Side Structure (`client/src/`)

```
src/
├── modules/
│   ├── auth/                          # Authentication module
│   │   ├── components/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── RegisterForm.jsx
│   │   │   ├── ProfileSetup.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── ProfileSetupPage.jsx
│   │   │   └── UnauthorizedPage.jsx
│   │   ├── services/
│   │   │   └── authService.js
│   │   └── hooks/
│   │       └── useAuth.js
│   │
│   ├── learning-dashboard/           # Learning & Training module
│   │   ├── components/
│   │   │   ├── LearningHome.jsx
│   │   │   ├── CodingPractice.jsx
│   │   │   ├── InterviewPrep.jsx
│   │   │   ├── MockInterviews.jsx
│   │   │   ├── JobRoadmaps.jsx
│   │   │   ├── Leaderboard.jsx
│   │   │   ├── PerformanceTracker.jsx
│   │   │   ├── StudyPlan.jsx
│   │   │   ├── DailyChallenge.jsx
│   │   │   ├── SkillGapAnalyzer.jsx
│   │   │   ├── CareerRoadmapBuilder.jsx
│   │   │   └── InterviewQuestionLibrary.jsx
│   │   ├── pages/
│   │   │   ├── LearningDashboardPage.jsx
│   │   │   ├── PracticeSessionPage.jsx
│   │   │   ├── RoadmapViewPage.jsx
│   │   │   └── InterviewPrepPage.jsx
│   │   ├── services/
│   │   │   ├── learningApi.js
│   │   │   ├── codingChallengeService.js
│   │   │   ├── interviewService.js
│   │   │   └── roadmapService.js
│   │   └── hooks/
│   │       ├── useLearningProgress.js
│   │       ├── useCodingChallenge.js
│   │       └── useRoadmapData.js
│   │
│   ├── recruiter/                    # Recruiter/ATS module
│   │   ├── components/
│   │   │   ├── RecruiterDashboard.jsx
│   │   │   ├── CandidateSearch.jsx
│   │   │   ├── JobPostForm.jsx
│   │   │   ├── ApplicationsManager.jsx
│   │   │   ├── CandidateDetail.jsx
│   │   │   ├── SavedCandidates.jsx
│   │   │   ├── MyInvites.jsx
│   │   │   ├── HiringPipeline.jsx
│   │   │   └── JobApplicants.jsx
│   │   ├── pages/
│   │   │   ├── RecruiterDashboardPage.jsx
│   │   │   ├── RecruiterJobsPage.jsx
│   │   │   ├── CandidateSearchPage.jsx
│   │   │   ├── JobCreatePage.jsx
│   │   │   └── ApplicationsPage.jsx
│   │   ├── services/
│   │   │   ├── recruiterApi.js
│   │   │   ├── candidateSearchService.js
│   │   │   ├── jobPostingService.js
│   │   │   └── applicationService.js
│   │   └── hooks/
│   │       ├── useRecruiterDashboard.js
│   │       ├── useCandidateSearch.js
│   │       └── useApplications.js
│   │
│   ├── job-dashboard/                # Candidate Job Dashboard module
│   │   ├── components/
│   │   │   ├── JobList.jsx
│   │   │   ├── JobCard.jsx
│   │   │   ├── JobDetails.jsx
│   │   │   ├── ApplicationTracker.jsx
│   │   │   ├── SavedJobs.jsx
│   │   │   ├── JobFilter.jsx
│   │   │   └── ApplicationStatus.jsx
│   │   ├── pages/
│   │   │   ├── JobDashboardPage.jsx
│   │   │   ├── SavedJobsPage.jsx
│   │   │   ├── ApplicationsPage.jsx
│   │   │   ├── JobDetailPage.jsx
│   │   │   └── JobSearchPage.jsx
│   │   ├── services/
│   │   │   ├── jobApi.js
│   │   │   ├── applicationService.js
│   │   │   └── jobSearchService.js
│   │   └── hooks/
│   │       ├── useJobSearch.js
│   │       ├── useApplications.js
│   │       └── useSavedJobs.js
│   │
│   └── profile/                      # User Profile module
│       ├── components/
│       │   ├── ProfileCard.jsx
│       │   ├── ProfileForm.jsx
│       │   ├── ProfileSettings.jsx
│       │   └── CandidateProfile.jsx
│       ├── pages/
│       │   ├── ProfilePage.jsx
│       │   └── CandidateProfilePage.jsx
│       ├── services/
│       │   └── profileService.js
│       └── hooks/
│           └── useProfile.js
│
├── shared/                           # Shared, reusable code
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── Input.jsx
│   │   ├── Badge.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Footer.jsx
│   │   ├── ErrorBoundary.jsx
│   │   ├── ConnectionStatus.jsx
│   │   ├── Toast.jsx
│   │   └── Loader.jsx
│   ├── layouts/
│   │   ├── MainLayout.jsx
│   │   ├── DashboardLayout.jsx
│   │   ├── AuthLayout.jsx
│   │   └── BlankLayout.jsx
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useToast.js
│   │   ├── useRedux.js
│   │   └── useAPI.js
│   ├── utils/
│   │   ├── api.js
│   │   ├── validators.js
│   │   ├── helpers.js
│   │   ├── constants.js
│   │   └── logger.js
│   ├── contexts/
│   │   ├── AuthContext.js
│   │   ├── ToastContext.js
│   │   └── ThemeContext.js
│   └── styles/
│       ├── global.css
│       ├── variables.css
│       └── tailwind.css
│
├── context/                          # Global state contexts
│   └── LearningContext.js
│
├── redux/                            # Redux store (if using)
│   └── ...
│
├── App.jsx                           # Main app component
├── index.js                          # Entry point
└── styles/                           # Global styles


### Server-Side Structure (`server/`)

```

server/
├── modules/
│ ├── auth/
│ │ ├── auth.controller.js
│ │ ├── auth.routes.js
│ │ ├── auth.service.js
│ │ ├── auth.model.js
│ │ └── auth.validator.js
│ │
│ ├── learning/
│ │ ├── learning.controller.js
│ │ ├── learning.routes.js
│ │ ├── learning.service.js
│ │ ├── learning.model.js
│ │ └── learning.validator.js
│ │
│ ├── recruiter/
│ │ ├── recruiter.controller.js
│ │ ├── recruiter.routes.js
│ │ ├── recruiter.service.js
│ │ ├── recruiter.model.js
│ │ └── recruiter.validator.js
│ │
│ ├── jobs/
│ │ ├── jobs.controller.js
│ │ ├── jobs.routes.js
│ │ ├── jobs.service.js
│ │ ├── jobs.model.js
│ │ └── jobs.validator.js
│ │
│ ├── candidates/
│ │ ├── candidates.controller.js
│ │ ├── candidates.routes.js
│ │ ├── candidates.service.js
│ │ ├── candidates.model.js
│ │ └── candidates.validator.js
│ │
│ └── applications/
│ ├── applications.controller.js
│ ├── applications.routes.js
│ ├── applications.service.js
│ ├── applications.model.js
│ └── applications.validator.js
│
├── services/
│ ├── email.service.js
│ ├── file.service.js
│ ├── notification.service.js
│ ├── search.service.js
│ └── recommendation.service.js
│
├── shared/
│ ├── utils/
│ │ ├── logger.js
│ │ ├── validators.js
│ │ ├── helpers.js
│ │ └── constants.js
│ ├── middleware/
│ │ ├── auth.middleware.js
│ │ ├── errorHandler.middleware.js
│ │ ├── validation.middleware.js
│ │ └── corsHandler.middleware.js
│ └── configs/
│ ├── database.js
│ ├── redis.js
│ └── env.js
│
├── models/ # [DEPRECATED] Move to modules
│ └── (keep for backward compatibility)
│
├── routes/ # [DEPRECATED] Move to modules
│ └── (keep for backward compatibility)
│
├── middleware/ # [DEPRECATED] Move to shared/middleware
│ └── (keep references to shared)
│
├── src/
│ ├── app.js # Main app setup
│ └── server.js # Server startup
│
├── app.js # App configuration
├── index.js # Entry point
└── server.js # Server startup

---

## Migration Plan

### Phase 1: Setup (Completed ✓)

- [x] Create new module directory structures on both client and server

### Phase 2: Client-Side Migration

- [ ] Move auth files (Login, Register, ProfileSetup) to `modules/auth/`
- [ ] Move learning dashboard files to `modules/learning-dashboard/`
- [ ] Move recruiter files to `modules/recruiter/`
- [ ] Move job dashboard files to `modules/job-dashboard/`
- [ ] Move profile files to `modules/profile/`
- [ ] Move shared components to `shared/components/`
- [ ] Consolidate layouts in `shared/layouts/`
- [ ] Move hooks to appropriate modules
- [ ] Move services to appropriate modules
- [ ] Update import paths in `App.jsx`
- [ ] Update import paths across all components

### Phase 3: Server-Side Migration

- [ ] Create module controllers from existing routes
- [ ] Create module services for business logic
- [ ] Organize models by module
- [ ] Create module routes files
- [ ] Migrate middleware to `shared/middleware/`
- [ ] Create service layer for cross-cutting concerns
- [ ] Update main app.js to import modular routes

### Phase 4: Cleanup

- [ ] Remove old directory structures (keep for reference)
- [ ] Audit for unused files and dependencies
- [ ] Create module-level README files
- [ ] Update project documentation

---

## File Migration Mapping

### Auth Module

**Source → Destination**

- `pages/Login.js` → `modules/auth/pages/LoginPage.jsx`
- `pages/Register.js` → `modules/auth/pages/RegisterPage.jsx`
- `pages/ProfileSetup.js` → `modules/auth/pages/ProfileSetupPage.jsx`
- `pages/Unauthorized.js` → `modules/auth/pages/UnauthorizedPage.jsx`
- `components/ProtectedRoute.js` → `modules/auth/components/ProtectedRoute.jsx`
- `components/RequireAuth.js` → `modules/auth/components/RequireAuth.jsx`

### Learning Dashboard Module

**Components:**

- `pages/LearningDashboard.js` → `modules/learning-dashboard/pages/LearningDashboardPage.jsx`
- `pages/LearningHome.js` → `modules/learning-dashboard/components/LearningHome.jsx`
- `pages/CodingPractice.js` → `modules/learning-dashboard/components/CodingPractice.jsx`
- `pages/InterviewPrep.js` → `modules/learning-dashboard/components/InterviewPrep.jsx`
- `pages/MockInterviews.js` → `modules/learning-dashboard/components/MockInterviews.jsx`
- `pages/JobRoadmaps.js` → `modules/learning-dashboard/components/JobRoadmaps.jsx`
- `pages/Leaderboard.js` → `modules/learning-dashboard/components/Leaderboard.jsx`
- `pages/PerformanceTracker.js` → `modules/learning-dashboard/components/PerformanceTracker.jsx`
- `pages/DailyChallenge.js` → `modules/learning-dashboard/components/DailyChallenge.jsx`
- `pages/SkillGapAnalyzer.js` → `modules/learning-dashboard/components/SkillGapAnalyzer.jsx`
- `pages/CareerRoadmapBuilder.js` → `modules/learning-dashboard/components/CareerRoadmapBuilder.jsx`
- `pages/InterviewQuestionLibrary.js` → `modules/learning-dashboard/components/InterviewQuestionLibrary.jsx`

**Services:**

- `services/learningAPI.js` → `modules/learning-dashboard/services/learningApi.js`

### Recruiter Module

**Components:**

- `pages/ATSDashboard.js` → `modules/recruiter/pages/RecruiterDashboardPage.jsx`
- `pages/RecruiterDashboard.js` → `modules/recruiter/components/RecruiterDashboard.jsx`
- `pages/AdvancedCandidateSearch.js` → `modules/recruiter/components/CandidateSearch.jsx`
- `pages/ATS/CandidateDetail.js` → `modules/recruiter/components/CandidateDetail.jsx`
- `pages/ATS/MyInvites.js` → `modules/recruiter/components/MyInvites.jsx`
- `pages/ATS/SavedCandidates.js` → `modules/recruiter/components/SavedCandidates.jsx`
- `pages/JobApplicantsPage.js` → `modules/recruiter/components/JobApplicants.jsx`
- `components/ATS/` → `modules/recruiter/components/`
- `components/HiringPipelineATS.js` → `modules/recruiter/components/HiringPipeline.jsx`

### Job Dashboard Module

**Components:**

- `pages/JobDashboard.js` → `modules/job-dashboard/pages/JobDashboardPage.jsx`
- `pages/CandidateJobs.js` → `modules/job-dashboard/pages/CandidateJobsPage.jsx`
- `pages/JobDetail.js` → `modules/job-dashboard/components/JobDetail.jsx`
- `pages/JobDetailsPage.js` → `modules/job-dashboard/pages/JobDetailsPage.jsx`
- `pages/JobList.js` → `modules/job-dashboard/components/JobList.jsx`
- `components/JobCard.js` → `modules/job-dashboard/components/JobCard.jsx`
- `components/RecommendedJobsSection.js` → `modules/job-dashboard/components/RecommendedJobsSection.jsx`

### Profile Module

**Components:**

- `pages/Profile.js` → `modules/profile/pages/ProfilePage.jsx`
- `pages/CandidateProfilePage.js` → `modules/profile/pages/CandidateProfilePage.jsx`
- `components/ProfileCard.js` → `modules/profile/components/ProfileCard.jsx`

### Shared Components

**Move to `shared/components/`:**

- `components/Navbar.js`
- `components/Sidebar.js`
- `components/Footer.js`
- `components/Layout.js`
- `components/MainContainer.js`
- `components/ErrorBoundary.js`
- `components/ConnectionStatus.js`
- `components/Toast.js`
- `components/Badge.js`
- `components/Card.js` (if exists)
- `components/Button.js` (if exists)
- `components/Modal.js` (if exists)

### Shared Layouts

**Move to `shared/layouts/`:**

- `components/LearningDashboardLayout.js` → `shared/layouts/LearningDashboardLayout.jsx`
- `components/ATSLayout.js` → `shared/layouts/RecruiterLayout.jsx`

---

## Benefits of This Architecture

1. **Improved Maintainability**: Related code is grouped together, making features easier to find and modify
2. **Better Scalability**: New features can be added as self-contained modules
3. **Reusability**: Shared components and utilities are centralized and easy to import
4. **Team Productivity**: Clear separation makes it easy for multiple developers to work in parallel
5. **Easier Testing**: Modular code is easier to unit test and mock
6. **Performance**: Lazy loading becomes easier with module-based structure
7. **Onboarding**: New developers can quickly understand the codebase

---

## Implementation Notes

- Use **absolute imports** in `jsconfig.json` for cleaner paths
- Create **index.js** files in each module for cleaner exports
- Follow **consistent naming conventions** (PascalCase for components, camelCase for functions)
- Add **README.md** in each major module explaining its purpose
- Keep **backward compatibility** by maintaining old paths during transition
- Update **tests** to match new structure

---

## Status Tracking

> Last Updated: March 8, 2026
> Status: Phase 1 Complete ✓
