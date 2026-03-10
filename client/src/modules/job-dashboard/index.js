// Job Dashboard Module Index
// Centralized exports for job dashboard module

// Pages
export { default as JobDashboardPage } from './pages/JobDashboardPage';
export { default as SavedJobsPage } from './pages/SavedJobsPage';
export { default as ApplicationsPage } from './pages/ApplicationsPage';
export { default as JobDetailPage } from './pages/JobDetailPage';
export { default as JobSearchPage } from './pages/JobSearchPage';

// Components
export { default as JobList } from './components/JobList';
export { default as JobCard } from './components/JobCard';
export { default as JobDetails } from './components/JobDetails';
export { default as ApplicationTracker } from './components/ApplicationTracker';
export { default as SavedJobs } from './components/SavedJobs';
export { default as JobFilter } from './components/JobFilter';
export { default as ApplicationStatus } from './components/ApplicationStatus';

// Hooks
export { useJobSearch } from './hooks/useJobSearch';
export { useApplications } from './hooks/useApplications';
export { useSavedJobs } from './hooks/useSavedJobs';

// Services
export * as jobApi from './services/jobApi';
export * as applicationService from './services/applicationService';
export * as jobSearchService from './services/jobSearchService';
