import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import './styles/global.css';
import Landing from './pages/Landing';
import { LandingPage } from './pages/LandingPage';
import { InterviewPrepGuide } from './pages/InterviewPrepGuide';
import { CodingPracticeGuide } from './pages/CodingPracticeGuide';
import { CareerRoadmapsGuide } from './pages/CareerRoadmapsGuide';
import { useParams } from 'react-router-dom';

// simple helper to redirect old ATS candidate paths to new recruiter route
function RedirectToRecruiterCandidate() {
  const { candidateId } = useParams();
  return <Navigate to={`/recruiter/candidate/${candidateId}`} replace />;
}

import JobDetail from './pages/JobDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import CandidateDashboard from './pages/CandidateDashboard';
import CandidateJobs from './pages/CandidateJobs';
import Profile from './pages/Profile';
import ATSDashboard from './pages/ATSDashboard';
import JobApplicantsPage from './pages/JobApplicantsPage';
import JobApplicantsPageRoute from './pages/JobApplicantsPageRoute';
import AdvancedCandidateSearch from './pages/AdvancedCandidateSearch';
import CandidateSearchPage from './pages/CandidateSearchPage';
import SearchResultsPage from './pages/SearchResultsPage';
import JobTrackerPage from './pages/JobTrackerPage';
import CandidateProfilePage from './pages/CandidateProfilePage';
import CompanyPage from './pages/CompanyPage';
import CandidateDetail from './pages/ATS/CandidateDetail';
import MyInvites from './pages/ATS/MyInvites';
import SavedCandidates from './pages/ATS/SavedCandidates';
import Layout from './components/Layout';
import ATSLayout from './components/ATSLayout';
import CompaniesList from './pages/CompaniesList';
import Resources from './pages/Resources';
import CareerTips from './pages/CareerTips';
import ResumeGuide from './pages/ResumeGuide';
import InterviewPrep from './pages/InterviewPrep';
import SalaryGuide from './pages/SalaryGuide';
import InterviewPracticeDashboard from './pages/InterviewPracticeDashboard';
import JobRoadmaps from './pages/JobRoadmaps';
import InterviewQuestionLibrary from './pages/InterviewQuestionLibrary';
import CodingPractice from './pages/CodingPractice';
import MockInterviews from './pages/MockInterviews';
import PerformanceTracker from './pages/PerformanceTracker';
import InterviewInvites from './pages/InterviewInvites';
// Admin imports
import AdminLogin from './pages/Admin/AdminLogin';
import AdminDashboard from './pages/Admin/AdminDashboard';
import Leaderboard from './pages/Leaderboard';
import CompanyInterviewPrep from './pages/CompanyInterviewPrep';
import SkillGapAnalyzer from './pages/SkillGapAnalyzer';
import DailyChallenge from './pages/DailyChallenge';
import LearningDashboard from './pages/LearningDashboard';
import LearningDashboardLayout from './components/LearningDashboardLayout';
import Whiteboard from './components/Whiteboard';
import LearningHome from './pages/LearningHome';
import MyProfile from './pages/MyProfile';
import LearningModuleDetail from './pages/Learning/LearningModuleDetail';
import RecommendedJobs from './pages/RecommendedJobs';
import CodingPracticeWrapper from './pages/CodingPracticeWrapper';
import InterviewQuestionsWrapper from './pages/InterviewQuestionsWrapper';
import MockInterviewsWrapper from './pages/MockInterviewsWrapper';
import JobRoadmapsWrapper from './pages/JobRoadmapsWrapper';
import PerformanceTrackerWrapper from './pages/PerformanceTrackerWrapper';
import LeaderboardWrapper from './pages/LeaderboardWrapper';
import DailyChallengesWrapper from './pages/DailyChallengesWrapper';
import StudyPlanWrapper from './pages/StudyPlanWrapper';
import LearningSettingsWrapper from './pages/LearningSettingsWrapper';
import AIRoadmapGeneratorWrapper from './pages/AIRoadmapGeneratorWrapper';
import AIStudyPlanWrapper from './pages/AIStudyPlanWrapper';
import AIMockInterviewWrapper from './pages/AIMockInterviewWrapper';
import AISkillGapAnalyzerWrapper from './pages/AISkillGapAnalyzerWrapper';
import ExperienceRoadmapsWrapper from './pages/ExperienceRoadmapsWrapper';
import JobDashboard from './pages/JobDashboard';
import CareerIntelligenceDashboard from './pages/CareerIntelligenceDashboard';
import CareerRoadmapBuilder from './pages/CareerRoadmapBuilder';
import AdvancedCareerRoadmapBuilder from './pages/AdvancedCareerRoadmapBuilder';
import AdvancedRoadmapBuilder from './pages/AdvancedRoadmapBuilder';
import ExperienceRoadmap from './components/ExperienceRoadmap';
import JobDetailsPage from './pages/JobDetailsPage';
import DashboardSelection from './pages/DashboardSelection';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';
import JobMatchNotifications from './components/JobMatchNotifications';
import { ToastProvider, useToast } from './components/Toast';
import { setToastFunctions } from './utils/api';
import ErrorBoundary from './components/ErrorBoundary';
import ConnectionStatus from './components/ConnectionStatus';
import { LearningProvider } from './context/LearningContext';

// @ts-ignore-next-line
function RouterContent({ user, setUser }) {
  const navigate = useNavigate();
  const { showError, showWarning } = useToast();

  useEffect(() => {
    // Set up toast functions for API utility
    setToastFunctions(showError, showWarning);
  }, [showError, showWarning]);

  useEffect(() => {
    // Listen for custom navigation events from non-component utilities
    const handleUnauthorized = () => {
      navigate('/login');
    };

    const handleNavigateHome = () => {
      navigate('/');
    };

    window.addEventListener('api:unauthorized', handleUnauthorized);
    window.addEventListener('navigation:home', handleNavigateHome);

    return () => {
      window.removeEventListener('api:unauthorized', handleUnauthorized);
      window.removeEventListener('navigation:home', handleNavigateHome);
    };
  }, [navigate]);

  return (
    <>
      <ConnectionStatus />
      {/* @ts-ignore - user object may have dynamic properties from API */}
      {user && <JobMatchNotifications userId={user._id} />}
      <Routes>
        <Route path="/" element={<Landing user={user} setUser={setUser} />} />
        <Route path="/interview-prep" element={<InterviewPrepGuide />} />
        <Route path="/coding-practice" element={<CodingPracticeGuide />} />
        <Route path="/career-roadmaps" element={<CareerRoadmapsGuide />} />
        <Route path="/career-roadmap-builder" element={<CareerRoadmapBuilder />} />
        <Route path="/shared-roadmap/:publicId" element={<CareerRoadmapBuilder />} />
        <Route path="/roadmaps/advanced" element={<AdvancedRoadmapBuilder />} />
        <Route path="/roadmaps/experience/:experience" element={<ExperienceRoadmap />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register setUser={setUser} />} />
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        {/* Profile Setup */}
        <Route path="/unauthorized" element={<Unauthorized user={user} setUser={setUser} />} />

        {/* pages that require sidebar/layout */}
        <Route
          path="/profile"
          element={<Layout user={user} setUser={setUser}><Profile /></Layout>}
        />
        <Route
          path="/job/:id"
          element={<Layout user={user} setUser={setUser}><JobDetail /></Layout>}
        />
        <Route
          path="/profile-setup"
          element={<Navigate to="/candidate-dashboard" replace />}
        />
        <Route
          path="/dashboard"
          element={
            (() => {
              // @ts-ignore - user object may have dynamic properties from API
              const isRecruiter = user && user.role === 'recruiter';
              return (
                <Navigate
                  to={isRecruiter ? '/recruiter' : '/choose-dashboard'}
                  replace
                />
              );
            })()
          }
        />
        {/* Dashboard Selection */}
        <Route
          path="/choose-dashboard"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <DashboardSelection user={user} />
            </ProtectedRoute>
          }
        />
        {/* Career Intelligence Dashboard */}
        <Route
          path="/career-intelligence"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <CareerIntelligenceDashboard user={user} />
            </ProtectedRoute>
          }
        />
        {/* Advanced Career Roadmap Builder */}
        <Route
          path="/advanced-career-roadmap-builder"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <AdvancedCareerRoadmapBuilder user={user} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/advanced-career-roadmap-builder/:roadmapId"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <AdvancedCareerRoadmapBuilder user={user} />
            </ProtectedRoute>
          }
        />
        {/* Job Details Page */}
        <Route
          path="/job/:jobId"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <JobDetailsPage />
            </ProtectedRoute>
          }
        />
        {/* Job Dashboard */}
        <Route
          path="/job-dashboard"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <CandidateDashboard />
            </ProtectedRoute>
          }
        />
        {/* Legacy route - redirect to job-dashboard */}
        <Route
          path="/candidate-dashboard"
          element={
            <Navigate to="/job-dashboard" replace />
          }
        />
        {/* Learning Dashboard with nested routes */}
        <Route
          path="/learning-dashboard"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <LearningDashboardLayout user={user} />
            </ProtectedRoute>
          }
        >
          <Route index element={<LearningHome />} />
          <Route path="practice" element={<CodingPracticeWrapper />} />
          <Route path="interview-questions" element={<InterviewQuestionsWrapper />} />
          <Route path="mock-interviews" element={<MockInterviewsWrapper />} />
          <Route path="roadmaps" element={<JobRoadmapsWrapper />} />
          <Route path="roadmaps/:roadmapId" element={<CareerRoadmapBuilder />} />
          <Route path="performance" element={<PerformanceTrackerWrapper />} />
          <Route path="leaderboard" element={<LeaderboardWrapper />} />
          <Route path="daily-challenges" element={<DailyChallengesWrapper />} />
          <Route path="study-plan" element={<StudyPlanWrapper />} />
          <Route path="career-intelligence" element={<CareerIntelligenceDashboard />} />
          {/* AI Features Routes */}
          <Route path="ai-roadmap" element={<AIRoadmapGeneratorWrapper />} />
          <Route path="ai-study-plan" element={<AIStudyPlanWrapper />} />
          <Route path="ai-mock-interview" element={<AIMockInterviewWrapper />} />
          <Route path="ai-skill-gap" element={<AISkillGapAnalyzerWrapper />} />
          <Route path="experience-roadmaps" element={<ExperienceRoadmapsWrapper />} />
          <Route path="settings" element={<LearningSettingsWrapper />} />
        </Route>
        {/* Legacy routes - redirect to nested learning dashboard */}
        <Route
          path="/interview-practice"
          element={<Navigate to="/learning-dashboard" replace />}
        />
        <Route
          path="/job-roadmaps"
          element={<Navigate to="/learning-dashboard/roadmaps" replace />}
        />
        <Route
          path="/interview-questions"
          element={<Navigate to="/learning-dashboard/interview-questions" replace />}
        />
        <Route
          path="/coding-practice"
          element={<Navigate to="/learning-dashboard/practice" replace />}
        />
        <Route
          path="/mock-interviews"
          element={<Navigate to="/learning-dashboard/mock-interviews" replace />}
        />
        <Route
          path="/performance-tracker"
          element={<Navigate to="/learning-dashboard/performance" replace />}
        />
        <Route
          path="/leaderboard"
          element={<Navigate to="/learning-dashboard/leaderboard" replace />}
        />
        <Route
          path="/daily-challenge"
          element={<Navigate to="/learning-dashboard/daily-challenges" replace />}
        />
        <Route
          path="/skill-gap"
          element={<Navigate to="/learning-dashboard" replace />}
        />
        <Route
          path="/whiteboard"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <Layout user={user} setUser={setUser}><Whiteboard /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/company-interview-prep"
          element={<Navigate to="/learning-dashboard" replace />}
        />
        <Route
          path="/mock-interviews"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <Layout user={user} setUser={setUser}><MockInterviews /></Layout>
            </ProtectedRoute>
          }
        />
        {/* Legacy routes - redirect to nested learning dashboard */}
        <Route
          path="/performance-tracker"
          element={<Navigate to="/learning-dashboard/performance" replace />}
        />
        <Route
          path="/leaderboard"
          element={<Navigate to="/learning-dashboard/leaderboard" replace />}
        />
        <Route
          path="/company-interview-prep"
          element={<Navigate to="/learning-dashboard" replace />}
        />
        <Route
          path="/skill-gap"
          element={<Navigate to="/learning-dashboard" replace />}
        />
        <Route
          path="/daily-challenge"
          element={<Navigate to="/learning-dashboard/daily-challenges" replace />}
        />
        <Route
          path="/recruiter"
          element={
            <ProtectedRoute user={user} requiredRole="recruiter">
              <ATSLayout user={user}>
                <ATSDashboard />
              </ATSLayout>
            </ProtectedRoute>
          }
        />
        {/* unified recruiter candidate profile route */}
        <Route
          path="/recruiter/candidate/:candidateId"
          element={
            <ProtectedRoute user={user} requiredRole="recruiter">
              <ATSLayout user={user}><CandidateDetail /></ATSLayout>
            </ProtectedRoute>
          }
        />
        {/* legacy path kept for compatibility; will redirect to new route */}
        <Route
          path="/ats/candidate/:candidateId"
          element={<RedirectToRecruiterCandidate />}
        />
        <Route
          path="/ats/invites"
          element={
            <ProtectedRoute user={user} requiredRole="recruiter">
              <ATSLayout user={user}><MyInvites /></ATSLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/ats/saved-candidates"
          element={
            <ProtectedRoute user={user} requiredRole="recruiter">
              <ATSLayout user={user}><SavedCandidates /></ATSLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/recruiter/job/:jobId/applicants"
          element={
            <ProtectedRoute user={user} requiredRole="recruiter">
              <Layout user={user} setUser={setUser}>
                <JobApplicantsPageRoute />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Old Advanced Search - kept for backward compatibility */}
        <Route
          path="/search-candidates-old"
          element={<Layout user={user} setUser={setUser}><AdvancedCandidateSearch /></Layout>}
        />

        {/* New Search Flow */}
        <Route
          path="/search-candidates"
          element={
            <ProtectedRoute user={user} requiredRole="recruiter">
              <Layout user={user} setUser={setUser}><CandidateSearchPage /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/search-results"
          element={
            <ProtectedRoute user={user} requiredRole="recruiter">
              <Layout user={user} setUser={setUser}><SearchResultsPage /></Layout>
            </ProtectedRoute>
          }
        />

        {/* Job Tracker for candidates */}
        <Route
          path="/job-tracker"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <Layout user={user} setUser={setUser}><JobTrackerPage /></Layout>
            </ProtectedRoute>
          }
        />

        {/* Interview Invites for candidates */}
        <Route
          path="/interview-invites"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <Layout user={user} setUser={setUser}><InterviewInvites /></Layout>
            </ProtectedRoute>
          }
        />

        {/* Candidate Profile for recruiters */}
        <Route
          path="/candidate-profile/:candidateId"
          element={<Layout user={user} setUser={setUser}><CandidateProfilePage /></Layout>}
        />
        {/* My Profile for candidates */}
        <Route
          path="/my-profile"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <Layout user={user} setUser={setUser}><MyProfile /></Layout>
            </ProtectedRoute>
          }
        />
        {/* Learning Module Detail */}
        <Route
          path="/learning/module/:moduleId"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <Layout user={user} setUser={setUser}><LearningModuleDetail /></Layout>
            </ProtectedRoute>
          }
        />
        {/* Recommended Jobs */}
        <Route
          path="/recommended-jobs"
          element={
            <ProtectedRoute user={user} requiredRole="jobseeker">
              <Layout user={user} setUser={setUser}><RecommendedJobs /></Layout>
            </ProtectedRoute>
          }
        />
        {/* Jobs search page */}
        <Route
          path="/jobs"
          element={<Layout user={user} setUser={setUser}><CandidateJobs /></Layout>}
        />
        {/* Company detail page */}
        <Route
          path="/company/:companyId"
          element={<Layout user={user} setUser={setUser}><CompanyPage /></Layout>}
        />

        {/* New Pages - Global Site Pages */}
        <Route
          path="/companies-list"
          element={<Layout user={user} setUser={setUser}><CompaniesList /></Layout>}
        />
        <Route
          path="/resources"
          element={<Layout user={user} setUser={setUser}><Resources /></Layout>}
        />
        <Route
          path="/career-tips"
          element={<Layout user={user} setUser={setUser}><CareerTips /></Layout>}
        />
        <Route
          path="/resume-guide"
          element={<Layout user={user} setUser={setUser}><ResumeGuide /></Layout>}
        />
        <Route
          path="/interview-prep"
          element={<Layout user={user} setUser={setUser}><InterviewPrep /></Layout>}
        />
        <Route
          path="/salary-guide"
          element={<Layout user={user} setUser={setUser}><SalaryGuide /></Layout>}
        />
        <Route
          path="/about"
          element={<Layout user={user} setUser={setUser}><About /></Layout>}
        />
        <Route
          path="/contact"
          element={<Layout user={user} setUser={setUser}><Contact /></Layout>}
        />
        <Route
          path="/privacy"
          element={<Layout user={user} setUser={setUser}><PrivacyPolicy /></Layout>}
        />
        <Route
          path="/terms"
          element={<Layout user={user} setUser={setUser}><TermsOfService /></Layout>}
        />
        {/* Catch-all 404 route */}
        <Route
          path="*"
          element={<NotFound user={user} setUser={setUser} />}
        />
      </Routes>
    </>
  );
}

function AppContent() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (t) {
      try {
        setUser(JSON.parse(localStorage.getItem('user') || '{}'));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
  }, []);

  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true }}>
      <RouterContent user={user} setUser={setUser} />
    </BrowserRouter>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <LearningProvider>
          <AppContent />
        </LearningProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;
