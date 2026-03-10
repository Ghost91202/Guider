// Learning Module API Service
// This service handles all API calls for the learning dashboard

const API_BASE_URL = 'http://localhost:5000/api/learning';

const learningAPI = {
  // Get all coding problems
  async getProblems(page = 1, limit = 10) {
    try {
      const response = await fetch(`${API_BASE_URL}/problems?page=${page}&limit=${limit}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch problems');
      return await response.json();
    } catch (error) {
      console.error('Error fetching problems:', error);
      return { problems: [], total: 0 };
    }
  },

  // Get interview questions
  async getQuestions(category = '', page = 1, limit = 10) {
    try {
      const url = category
        ? `${API_BASE_URL}/questions?category=${category}&page=${page}&limit=${limit}`
        : `${API_BASE_URL}/questions?page=${page}&limit=${limit}`;

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch questions');
      return await response.json();
    } catch (error) {
      console.error('Error fetching questions:', error);
      return { questions: [], total: 0 };
    }
  },

  // Get roadmaps
  async getRoadmaps() {
    try {
      const response = await fetch(`${API_BASE_URL}/roadmaps`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch roadmaps');
      return await response.json();
    } catch (error) {
      console.error('Error fetching roadmaps:', error);
      return { roadmaps: [] };
    }
  },

  // Get leaderboard
  async getLeaderboard(page = 1, limit = 50) {
    try {
      const response = await fetch(`${API_BASE_URL}/leaderboard?page=${page}&limit=${limit}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch leaderboard');
      return await response.json();
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      return { users: [], total: 0 };
    }
  },

  // Get user performance metrics
  async getPerformance() {
    try {
      const response = await fetch(`${API_BASE_URL}/performance`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch performance');
      return await response.json();
    } catch (error) {
      console.error('Error fetching performance:', error);
      return { stats: {}, charts: [] };
    }
  },

  // Get daily challenge
  async getDailyChallenge() {
    try {
      const response = await fetch(`${API_BASE_URL}/daily-challenge`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch daily challenge');
      return await response.json();
    } catch (error) {
      console.error('Error fetching daily challenge:', error);
      return { challenge: null };
    }
  },

  // Submit solution
  async submitSolution(problemId, code) {
    try {
      const response = await fetch(`${API_BASE_URL}/problems/${problemId}/submit`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ code })
      });
      if (!response.ok) throw new Error('Failed to submit solution');
      return await response.json();
    } catch (error) {
      console.error('Error submitting solution:', error);
      return { success: false, error: error.message };
    }
  },

  // Mark question as completed
  async completeQuestion(questionId) {
    try {
      const response = await fetch(`${API_BASE_URL}/questions/${questionId}/complete`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to mark question as complete');
      return await response.json();
    } catch (error) {
      console.error('Error completing question:', error);
      return { success: false };
    }
  },

  // Get user stats
  async getUserStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/stats`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch stats');
      return await response.json();
    } catch (error) {
      console.error('Error fetching stats:', error);
      return {
        todayPoints: 0,
        weekPoints: 0,
        streak: 0,
        totalPoints: 0,
        totalSessions: 0,
        hoursSpent: 0
      };
    }
  },

  // Get interview readiness score
  async getReadinessScore() {
    try {
      const response = await fetch(`${API_BASE_URL}/readiness-score`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch readiness score');
      return await response.json();
    } catch (error) {
      console.error('Error fetching readiness score:', error);
      return { readinessScore: 0, level: 'Beginner' };
    }
  },

  // Start mock interview
  async startMockInterview(difficulty = 'intermediate', count = 5) {
    try {
      const response = await fetch(`${API_BASE_URL}/mock-interview/start`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ difficulty, count })
      });
      if (!response.ok) throw new Error('Failed to start mock interview');
      return await response.json();
    } catch (error) {
      console.error('Error starting mock interview:', error);
      return { sessionId: null, questions: [] };
    }
  },

  // Submit mock interview
  async submitMockInterview(sessionId, answers) {
    try {
      const response = await fetch(`${API_BASE_URL}/mock-interview/submit`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ sessionId, answers })
      });
      if (!response.ok) throw new Error('Failed to submit mock interview');
      return await response.json();
    } catch (error) {
      console.error('Error submitting mock interview:', error);
      return { score: 0, feedback: '' };
    }
  },

  // Get user study plan
  async getStudyPlan() {
    try {
      const response = await fetch(`${API_BASE_URL}/study-plan`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch study plan');
      return await response.json();
    } catch (error) {
      console.error('Error fetching study plan:', error);
      return { studyPlan: null };
    }
  },

  // Generate study plan
  async generateStudyPlan(jobRole, duration = 12) {
    try {
      const response = await fetch(`${API_BASE_URL}/generate-study-plan`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ jobRole, duration })
      });
      if (!response.ok) throw new Error('Failed to generate study plan');
      return await response.json();
    } catch (error) {
      console.error('Error generating study plan:', error);
      return { success: false, error: error.message };
    }
  },

  // Get recommendations
  async getRecommendations() {
    try {
      const response = await fetch(`${API_BASE_URL}/recommendations`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch recommendations');
      return await response.json();
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      return {
        roadmap: null,
        recommendedProblems: [],
        recommendedQuestions: [],
        skillGaps: []
      };
    }
  },

  // Skill gap analysis
  async skillGapAnalysis(jobRole) {
    try {
      const response = await fetch(`${API_BASE_URL}/skill-gap-analysis`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ jobRole })
      });
      if (!response.ok) throw new Error('Failed to analyze skill gaps');
      return await response.json();
    } catch (error) {
      console.error('Error analyzing skill gaps:', error);
      return { requiredSkills: [], optionalSkills: [], missingSkills: [] };
    }
  },

  // Get company interview guides
  async getCompanyGuides() {
    try {
      const response = await fetch(`${API_BASE_URL}/company-guides`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch company guides');
      return await response.json();
    } catch (error) {
      console.error('Error fetching company guides:', error);
      return { guides: [] };
    }
  },

  // Get specific company guide
  async getCompanyGuide(company) {
    try {
      const response = await fetch(`${API_BASE_URL}/company-guides/${company}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch company guide');
      return await response.json();
    } catch (error) {
      console.error('Error fetching company guide:', error);
      return { guide: null };
    }
  },

  // Get user progress
  async getProgress() {
    try {
      const response = await fetch(`${API_BASE_URL}/progress`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch progress');
      return await response.json();
    } catch (error) {
      console.error('Error fetching progress:', error);
      return { questionsAttempted: 0, codingProblemsSolved: 0, totalLearningPoints: 0 };
    }
  },

  // Complete daily challenge task
  async completeDailyChallengeTask(taskId) {
    try {
      const response = await fetch(`${API_BASE_URL}/daily-challenge/complete`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ taskId })
      });
      if (!response.ok) throw new Error('Failed to complete daily task');
      return await response.json();
    } catch (error) {
      console.error('Error completing daily task:', error);
      return { success: false };
    }
  }
};

export default learningAPI;
