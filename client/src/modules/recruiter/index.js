// Recruiter Module Index
// Centralized exports for recruiter/ATS module

// Pages
export { default as RecruiterDashboardPage } from './pages/RecruiterDashboardPage';
export { default as RecruiterJobsPage } from './pages/RecruiterJobsPage';
export { default as CandidateSearchPage } from './pages/CandidateSearchPage';
export { default as JobCreatePage } from './pages/JobCreatePage';
export { default as ApplicationsPage } from './pages/ApplicationsPage';

// Components
export { default as RecruiterDashboard } from './components/RecruiterDashboard';
export { default as CandidateSearch } from './components/CandidateSearch';
export { default as JobPostForm } from './components/JobPostForm';
export { default as ApplicationsManager } from './components/ApplicationsManager';
export { default as CandidateDetail } from './components/CandidateDetail';
export { default as SavedCandidates } from './components/SavedCandidates';
export { default as MyInvites } from './components/MyInvites';
export { default as HiringPipeline } from './components/HiringPipeline';
export { default as JobApplicants } from './components/JobApplicants';

// Hooks
export { useRecruiterDashboard } from './hooks/useRecruiterDashboard';
export { useCandidateSearch } from './hooks/useCandidateSearch';
export { useApplications } from './hooks/useApplications';

// Services
export * as recruiterApi from './services/recruiterApi';
export * as candidateSearchService from './services/candidateSearchService';
export * as jobPostingService from './services/jobPostingService';
export * as applicationService from './services/applicationService';
