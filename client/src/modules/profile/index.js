// Profile Module Index
// Centralized exports for user profile module

// Pages
export { default as ProfilePage } from './pages/ProfilePage';
export { default as CandidateProfilePage } from './pages/CandidateProfilePage';

// Components
export { default as ProfileCard } from './components/ProfileCard';
export { default as ProfileForm } from './components/ProfileForm';
export { default as ProfileSettings } from './components/ProfileSettings';
export { default as CandidateProfile } from './components/CandidateProfile';

// Hooks
export { useProfile } from './hooks/useProfile';

// Services
export * as profileService from './services/profileService';
