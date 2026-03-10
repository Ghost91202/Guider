# Job Dashboard Module

## Overview

The Job Dashboard module handles all candidate job-related features including job search, job applications, saved jobs, and application tracking.

## Directory Structure

```
job-dashboard/
├── components/      # Job dashboard components
├── pages/           # Page-level components
├── services/        # API calls for job features
├── hooks/           # Custom hooks for job searching/tracking
└── index.js         # Module exports
```

## Key Features

- Job search and discovery
- Job listing and filtering
- Job details page
- Application tracking
- Saved/bookmarked jobs
- Application status monitoring
- Job recommendations
- Job compatibility scoring
- Job alerts and notifications

## Usage

### Import Components

```javascript
import {
  JobList,
  JobCard,
  JobDetails,
  ApplicationTracker,
  SavedJobs,
} from "@jobs";
```

### Import Pages

```javascript
import { JobDashboardPage } from "@jobs/pages/JobDashboardPage";
import { SavedJobsPage } from "@jobs/pages/SavedJobsPage";
import { ApplicationsPage } from "@jobs/pages/ApplicationsPage";
```

### Use Services

```javascript
import * as jobApi from "@jobs/services/jobApi";

const jobs = await jobApi.searchJobs(filters);
const jobDetail = await jobApi.getJobDetail(jobId);
const savedJobs = await jobApi.getSavedJobs();
await jobApi.applyForJob(jobId);
```

### Use Hooks

```javascript
import { useJobSearch } from "@jobs/hooks/useJobSearch";

const { jobs, loading, filters, setFilters } = useJobSearch();
```

## Services

- `jobApi.searchJobs()` - Search jobs with filters
- `jobApi.getJobDetail()` - Get details for a specific job
- `jobApi.applyForJob()` - Submit job application
- `jobApi.getSavedJobs()` - Get user's saved jobs
- `jobApi.saveJob()` - Save job for later
- `jobApi.unsaveJob()` - Remove saved job
- `jobApi.getApplications()` - Get user's applications
- `jobApi.getApplicationStatus()` - Get status of specific application

## Filters Available

- Job title keywords
- Location
- Job type (Full-time, Part-time, Contract, etc.)
- Experience level
- Salary range
- Skills required
- Company

## Related Modules

- **Learning Dashboard**: Career roadmaps and skill building for job preparation
- **Profile**: User profile information used for job matching

## Related Files

- Context: `src/context/JobContext.js` (if exists)
- Redux store: `src/redux/jobs.js` (if using)
