// Learning Dashboard Module Index
// Centralized exports for learning dashboard module

// Pages
export { default as LearningDashboardPage } from './pages/LearningDashboardPage';
export { default as PracticeSessionPage } from './pages/PracticeSessionPage';
export { default as RoadmapViewPage } from './pages/RoadmapViewPage';
export { default as InterviewPrepPage } from './pages/InterviewPrepPage';

// Components
export { default as LearningHome } from './components/LearningHome';
export { default as CodingPractice } from './components/CodingPractice';
export { default as InterviewPrep } from './components/InterviewPrep';
export { default as MockInterviews } from './components/MockInterviews';
export { default as JobRoadmaps } from './components/JobRoadmaps';
export { default as Leaderboard } from './components/Leaderboard';
export { default as PerformanceTracker } from './components/PerformanceTracker';
export { default as StudyPlan } from './components/StudyPlan';
export { default as DailyChallenge } from './components/DailyChallenge';
export { default as SkillGapAnalyzer } from './components/SkillGapAnalyzer';
export { default as CareerRoadmapBuilder } from './components/CareerRoadmapBuilder';
export { default as InterviewQuestionLibrary } from './components/InterviewQuestionLibrary';

// Hooks
export { useLearningProgress } from './hooks/useLearningProgress';
export { useCodingChallenge } from './hooks/useCodingChallenge';
export { useRoadmapData } from './hooks/useRoadmapData';

// Services
export * as learningApi from './services/learningApi';
export * as codingChallengeService from './services/codingChallengeService';
export * as interviewService from './services/interviewService';
export * as roadmapService from './services/roadmapService';
