# Recruiter Module (ATS)

## Overview

The Recruiter module contains all recruiter/ATS (Applicant Tracking System) features for managing job postings, candidate search, applications, and hiring pipeline.

## Directory Structure

```
recruiter/
├── components/      # Recruiter UI components
├── pages/           # Page-level components
├── services/        # API calls for recruiter features
├── hooks/           # Custom hooks for recruiter
└── index.js         # Module exports
```

## Key Features

- Recruiter dashboard overview
- Advanced candidate search
- Job posting and management
- Application tracking
- Candidate detail view and profiles
- Saved/shortlisted candidates
- Interview invitations
- Hiring pipeline visualization
- Applicant screening and filtering

## Usage

### Import Components

```javascript
import {
  RecruiterDashboard,
  CandidateSearch,
  JobApplicants,
  HiringPipeline,
} from "@recruiter";
```

### Import Pages

```javascript
import { RecruiterDashboardPage } from "@recruiter/pages/RecruiterDashboardPage";
import { CandidateSearchPage } from "@recruiter/pages/CandidateSearchPage";
```

### Use Services

```javascript
import * as recruiterApi from "@recruiter/services/recruiterApi";

const candidates = await recruiterApi.searchCandidates(filters);
const jobs = await recruiterApi.getRecruiterJobs();
const applications = await recruiterApi.getApplications();
```

### Use Hooks

```javascript
import { useRecruiterDashboard } from "@recruiter/hooks/useRecruiterDashboard";

const { stats, recentApplications, openJobs } = useRecruiterDashboard();
```

## Services

- `recruiterApi.searchCandidates()` - Search candidates with filters
- `recruiterApi.saveCandidates()` - Save candidate to shortlist
- `recruiterApi.getSavedCandidates()` - Get shortlisted candidates
- `recruiterApi.postJob()` - Create new job posting
- `recruiterApi.getApplications()` - Get applications for recruiter's jobs
- `recruiterApi.updateApplicationStatus()` - Update application status
- `recruiterApi.sendInvite()` - Send interview invite to candidate

## Authorization

- All endpoints require recruiter role authentication
- Recruiters can only see candidates and applications within their company
- Company scoping is handled by the backend

## Related Files

- Context: `src/context/RecruiterContext.js` (if exists)
- Redux store: `src/redux/recruiter.js` (if using)
- Backend routes: `server/modules/recruiter/`
