import React, { createContext, useState, useCallback, useEffect } from 'react';
import learningAPI from '../services/learningAPI';

export const LearningContext = createContext();

export function LearningProvider({ children }) {
  const [stats, setStats] = useState({
    todayPoints: 0,
    todaySessions: 0,
    todayTime: 0,
    weekPoints: 0,
    streak: 0,
    rank: 0,
    totalSessions: 0,
    totalPoints: 0,
    hoursSpent: 0
  });

  const [problems, setProblems] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [roadmaps, setRoadmaps] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [dailyChallenge, setDailyChallenge] = useState(null);
  const [performance, setPerformance] = useState(null);
  const [readinessScore, setReadinessScore] = useState(null);
  const [currentMockSession, setCurrentMockSession] = useState(null);
  const [studyPlan, setStudyPlan] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [progress, setProgress] = useState(null);
  const [companyGuides, setCompanyGuides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch user stats
  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      const data = await learningAPI.getUserStats();
      setStats(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch problems
  const fetchProblems = useCallback(async (page = 1, limit = 10) => {
    try {
      setLoading(true);
      const data = await learningAPI.getProblems(page, limit);
      setProblems(data.problems || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch questions
  const fetchQuestions = useCallback(async (category = '', page = 1, limit = 10) => {
    try {
      setLoading(true);
      const data = await learningAPI.getQuestions(category, page, limit);
      setQuestions(data.questions || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch roadmaps
  const fetchRoadmaps = useCallback(async () => {
    try {
      setLoading(true);
      const data = await learningAPI.getRoadmaps();
      setRoadmaps(data.roadmaps || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch leaderboard
  const fetchLeaderboard = useCallback(async (page = 1, limit = 50) => {
    try {
      setLoading(true);
      const data = await learningAPI.getLeaderboard(page, limit);
      setLeaderboard(data.leaderboard || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch daily challenge
  const fetchDailyChallenge = useCallback(async () => {
    try {
      const data = await learningAPI.getDailyChallenge();
      setDailyChallenge(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch performance metrics
  const fetchPerformance = useCallback(async () => {
    try {
      setLoading(true);
      const data = await learningAPI.getPerformance();
      setPerformance(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch readiness score
  const fetchReadinessScore = useCallback(async () => {
    try {
      const data = await learningAPI.getReadinessScore();
      setReadinessScore(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch study plan
  const fetchStudyPlan = useCallback(async () => {
    try {
      const data = await learningAPI.getStudyPlan();
      setStudyPlan(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch recommendations
  const fetchRecommendations = useCallback(async () => {
    try {
      const data = await learningAPI.getRecommendations();
      setRecommendations(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch progress
  const fetchProgress = useCallback(async () => {
    try {
      const data = await learningAPI.getProgress();
      setProgress(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch company guides
  const fetchCompanyGuides = useCallback(async () => {
    try {
      const data = await learningAPI.getCompanyGuides();
      setCompanyGuides(data.guides || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Submit solution
  const submitSolution = useCallback(async (problemId, code) => {
    try {
      const result = await learningAPI.submitSolution(problemId, code);
      if (result.success) {
        await fetchStats();
      }
      return result;
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [fetchStats]);

  // Complete question
  const completeQuestion = useCallback(async (questionId) => {
    try {
      const result = await learningAPI.completeQuestion(questionId);
      if (result.success) {
        await fetchStats();
      }
      return result;
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [fetchStats]);

  // Start mock interview
  const startMockInterview = useCallback(async (difficulty = 'intermediate', count = 5) => {
    try {
      setLoading(true);
      const result = await learningAPI.startMockInterview(difficulty, count);
      setCurrentMockSession(result);
      setError(null);
      return result;
    } catch (err) {
      setError(err.message);
      return { sessionId: null, questions: [] };
    } finally {
      setLoading(false);
    }
  }, []);

  // Submit mock interview
  const submitMockInterview = useCallback(async (sessionId, answers) => {
    try {
      setLoading(true);
      const result = await learningAPI.submitMockInterview(sessionId, answers);
      if (result.sessionId) {
        await fetchStats();
        await fetchReadinessScore();
      }
      setError(null);
      return result;
    } catch (err) {
      setError(err.message);
      return { score: 0, feedback: '' };
    } finally {
      setLoading(false);
    }
  }, [fetchStats, fetchReadinessScore]);

  // Generate study plan
  const generateStudyPlan = useCallback(async (jobRole, duration = 12) => {
    try {
      setLoading(true);
      const result = await learningAPI.generateStudyPlan(jobRole, duration);
      if (result.success) {
        setStudyPlan(result.studyPlan);
      }
      setError(null);
      return result;
    } catch (err) {
      setError(err.message);
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  // Complete daily challenge task
  const completeDailyTask = useCallback(async (taskId) => {
    try {
      const result = await learningAPI.completeDailyChallengeTask(taskId);
      if (result.success) {
        await fetchStats();
        await fetchDailyChallenge();
      }
      return result;
    } catch (err) {
      return { success: false };
    }
  }, [fetchStats, fetchDailyChallenge]);

  // Skill gap analysis
  const analyzeSkillGap = useCallback(async (jobRole) => {
    try {
      const result = await learningAPI.skillGapAnalysis(jobRole);
      return result;
    } catch (err) {
      return { requiredSkills: [], optionalSkills: [] };
    }
  }, []);

  // Initial data load
  useEffect(() => {
    fetchStats();
    fetchRoadmaps();
    fetchDailyChallenge();
    fetchProgress();
    fetchReadinessScore();
  }, [fetchStats, fetchRoadmaps, fetchDailyChallenge, fetchProgress, fetchReadinessScore]);

  const value = {
    // State
    stats,
    problems,
    questions,
    roadmaps,
    leaderboard,
    dailyChallenge,
    performance,
    readinessScore,
    currentMockSession,
    studyPlan,
    recommendations,
    progress,
    companyGuides,
    loading,
    error,

    // Methods
    fetchStats,
    fetchProblems,
    fetchQuestions,
    fetchRoadmaps,
    fetchLeaderboard,
    fetchDailyChallenge,
    fetchPerformance,
    fetchReadinessScore,
    fetchStudyPlan,
    fetchRecommendations,
    fetchProgress,
    fetchCompanyGuides,
    submitSolution,
    completeQuestion,
    startMockInterview,
    submitMockInterview,
    generateStudyPlan,
    completeDailyTask,
    analyzeSkillGap
  };

  return (
    <LearningContext.Provider value={value}>
      {children}
    </LearningContext.Provider>
  );
}

// Custom hook to use learning context
export function useLearning() {
  const context = React.useContext(LearningContext);
  if (!context) {
    throw new Error('useLearning must be used within LearningProvider');
  }
  return context;
}
