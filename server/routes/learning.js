const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');

// Import models
const InterviewQuestion = require('../models/InterviewQuestion');
const CodingChallenge = require('../models/CodingChallenge');
const DailyChallenge = require('../models/DailyChallenge');
const MockInterview = require('../models/MockInterview');
const User = require('../models/User');

const {
  LearningRoadmap,
  UserLearningProgress,
  LeaderboardScore,
  StudyPlan,
  JobSkillRequirements,
  CompanyInterviewGuide,
  UserDailyProgress,
  CodeSubmission,
  MockInterviewSession,
  RoadmapProgress,
  UserLearningSettings,
  PracticeAttempt
} = require('../models/LearningModels');

// ==================== LEARNING ROADMAPS ====================

// GET all roadmaps (with optional job role filter)
router.get('/roadmaps', async (req, res) => {
  try {
    const { jobRole } = req.query;
    const filter = jobRole ? { jobRole } : {};
    const roadmaps = await LearningRoadmap.find(filter);
    res.json({ roadmaps, total: roadmaps.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET roadmap by ID
router.get('/roadmaps/:id', async (req, res) => {
  try {
    const roadmap = await LearningRoadmap.findById(req.params.id);
    if (!roadmap) return res.status(404).json({ error: 'Roadmap not found' });
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== INTERVIEW QUESTIONS ====================

// GET all interview questions with filters
router.get('/questions', async (req, res) => {
  try {
    const { category, jobRole, difficulty, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (jobRole) filter.jobRole = jobRole;
    if (difficulty) filter.difficulty = difficulty;

    const skip = (page - 1) * limit;
    const questions = await InterviewQuestion.find(filter)
      .skip(skip)
      .limit(parseInt(limit));
    const total = await InterviewQuestion.countDocuments(filter);

    res.json({
      questions,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single question
router.get('/questions/:id', async (req, res) => {
  try {
    const question = await InterviewQuestion.findById(req.params.id);
    if (!question) return res.status(404).json({ error: 'Question not found' });
    res.json(question);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== CODING PROBLEMS ====================

// GET all coding problems with filters
router.get('/problems', async (req, res) => {
  try {
    const { difficulty, topic, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (difficulty) filter.difficulty = difficulty;
    if (topic) filter.topic = topic;

    const skip = (page - 1) * limit;
    const problems = await CodingChallenge.find(filter)
      .skip(skip)
      .limit(parseInt(limit));
    const total = await CodingChallenge.countDocuments(filter);

    res.json({
      problems,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single problem
router.get('/problems/:id', async (req, res) => {
  try {
    const problem = await CodingChallenge.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });
    res.json(problem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SUBMIT SOLUTION (requires auth)
router.post('/problems/:id/submit', verifyToken, async (req, res) => {
  try {
    const { code, language = 'JavaScript' } = req.body;
    const problemId = req.params.id;
    const userId = req.userId;

    const problem = await CodingChallenge.findById(problemId);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    // Simulate test execution
    let testsPassed = 0;
    let testsFailed = 0;
    let success = false;
    let correctnessScore = 0;

    if (problem.testCases && code && code.length > 20) {
      for (let testCase of problem.testCases) {
        if (Math.random() > 0.3) {
          testsPassed++;
        } else {
          testsFailed++;
        }
      }
      success = testsFailed === 0;
      correctnessScore = (testsPassed / (problem.testCases.length || 1)) * 100;
    }

    // Record submission in database
    const submission = new CodeSubmission({
      userId,
      problemId,
      code,
      language,
      status: success ? 'passed' : 'failed',
      testsPassed,
      testsFailed,
      executionTime: Math.floor(Math.random() * 500) + 50,
      pointsAwarded: success ? 50 : 0
    });
    await submission.save();

    // Update user progress
    if (success) {
      await UserLearningProgress.findOneAndUpdate(
        { userId },
        {
          $inc: {
            codingProblemsSolved: 1,
            totalLearningPoints: 50,
            totalSessions: 1
          },
          lastActivityDate: new Date()
        },
        { upsert: true }
      );

      // Update leaderboard
      const user = await User.findById(userId);
      const progress = await UserLearningProgress.findOne({ userId });
      await LeaderboardScore.findOneAndUpdate(
        { userId },
        {
          totalPoints: progress.totalLearningPoints + 50,
          weekScore: (await LeaderboardScore.findOne({ userId }))?.weekScore ?
            (await LeaderboardScore.findOne({ userId })).weekScore + 50 : 50,
          userName: user ? `${user.firstName} ${user.lastName}` : 'Anonymous',
          userEmail: user?.email
        },
        { upsert: true }
      );
    }

    res.json({
      success,
      testsPassed,
      totalTests: problem.testCases ? problem.testCases.length : 0,
      correctnessScore: Math.round(correctnessScore),
      pointsAwarded: success ? 50 : 0,
      message: success ? 'All tests passed! +50 points' : `${testsPassed}/${problem.testCases?.length || 0} tests passed`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== INTERVIEW QUESTIONS SUBMISSION ====================

router.post('/questions/:id/complete', verifyToken, async (req, res) => {
  try {
    const { answer } = req.body;
    const questionId = req.params.id;
    const userId = req.userId;

    const question = await InterviewQuestion.findById(questionId);
    if (!question) return res.status(404).json({ error: 'Question not found' });

    // Store attempt
    const attempt = new PracticeAttempt({
      userId,
      questionId,
      answer,
      success: true
    });
    await attempt.save();

    // Update user progress
    await UserLearningProgress.findOneAndUpdate(
      { userId },
      {
        $inc: { questionsAttempted: 1, questionsCorrect: 1, totalLearningPoints: 30 },
        lastActivityDate: new Date()
      },
      { upsert: true }
    );

    res.json({ success: true, message: 'Answer recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== MOCK INTERVIEWS ====================

// START mock interview (requires auth)
router.post('/mock-interview/start', verifyToken, async (req, res) => {
  try {
    const { difficulty = 'Technical', count = 5 } = req.body;
    const userId = req.userId;

    // Get random interview questions
    const questions = await InterviewQuestion.find()
      .limit(count);

    // Create session
    const session = new MockInterview({
      userId,
      interviewType: difficulty,
      questions: questions.map(q => ({
        questionId: q._id,
        question: q.question
      }))
    });
    await session.save();

    res.json({
      sessionId: session._id,
      questions: questions.map(q => ({
        _id: q._id,
        question: q.question,
        category: q.category
      }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SUBMIT mock interview answers
router.post('/mock-interview/submit', verifyToken, async (req, res) => {
  try {
    const { sessionId, answers } = req.body;
    const userId = req.userId;

    const session = await MockInterview.findById(sessionId);
    if (!session) return res.status(404).json({ error: 'Session not found' });

    // Calculate score
    let score = 0;
    const feedbackItems = [];

    for (let i = 0; i < answers.length; i++) {
      if (answers[i].answer && answers[i].answer.length > 50) {
        score += 20; // Award points for substantial answers
        feedbackItems.push(`Q${i + 1}: Good answer provided`);
      } else {
        feedbackItems.push(`Q${i + 1}: Consider providing more detail`);
      }
    }

    session.questions = session.questions.map((q, idx) => ({
      ...q,
      candidateAnswer: answers[idx]?.answer || ''
    }));
    session.aiEvaluation = {
      overallScore: Math.min(score, 100),
      feedback: feedbackItems.join('; ')
    };
    await session.save();

    // Update user progress
    await UserLearningProgress.findOneAndUpdate(
      { userId },
      {
        $inc: {
          mockInterviewsCompleted: 1,
          totalLearningPoints: 100
        },
        lastActivityDate: new Date()
      },
      { upsert: true }
    );

    // Update leaderboard
    const progress = await UserLearningProgress.findOne({ userId });
    const user = await require('../models/User').findById(userId);
    await LeaderboardScore.findOneAndUpdate(
      { userId },
      {
        totalPoints: progress.totalLearningPoints,
        weekScore: (progress.weekScore || 0) + 100,
        userName: user?.firstName ? `${user.firstName} ${user.lastName}` : 'Anonymous',
        userEmail: user?.email
      },
      { upsert: true }
    );

    res.json({
      sessionId,
      score: Math.min(score, 100),
      feedback: feedbackItems.join('; '),
      message: 'Mock interview completed!'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== USER LEARNING PROGRESS ====================

// GET user progress (requires auth)
router.get('/progress', verifyToken, async (req, res) => {
  try {
    let progress = await UserLearningProgress.findOne({ userId: req.userId });

    if (!progress) {
      progress = new UserLearningProgress({ userId: req.userId });
      await progress.save();
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== LEADERBOARD ====================

// GET leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const { type = 'all', page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = LeaderboardScore.find();
    let sortBy = { totalPoints: -1 };

    if (type === 'weekly') {
      query = query.gt('updatedAt', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
      sortBy = { weekScore: -1 };
    } else if (type === 'monthly') {
      query = query.gt('updatedAt', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000));
      sortBy = { monthScore: -1 };
    }

    const leaderboard = await query
      .sort(sortBy)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await LeaderboardScore.countDocuments();

    // Add rank
    const ranked = leaderboard.map((item, index) => ({
      ...item.toObject(),
      rank: skip + index + 1
    }));

    res.json({
      leaderboard: ranked,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== PERFORMANCE TRACKER ====================

// GET user performance analytics
router.get('/performance', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const progress = await UserLearningProgress.findOne({ userId });

    if (!progress) {
      return res.json({
        codingAccuracy: 0,
        questionsSolved: 0,
        mockInterviewScore: 0,
        learningConsistency: 0,
        totalPoints: 0,
        rank: '--',
        message: 'No activity yet'
      });
    }

    const leaderboard = await LeaderboardScore.findOne({ userId });
    const attempts = await PracticeAttempt.find({ userId }).limit(30);

    // Calculate coding accuracy
    const codingAttempts = attempts.filter(a => a.problemId);
    const codingAccuracy = codingAttempts.length > 0
      ? (codingAttempts.filter(a => a.success).length / codingAttempts.length) * 100
      : 0;

    // Calculate consistency (last 7 days)
    const lastWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentAttempts = attempts.filter(a => new Date(a.createdAt) > lastWeek);
    const consistencyScore = Math.min((recentAttempts.length / 7) * 100, 100);

    res.json({
      codingAccuracy: Math.round(codingAccuracy),
      questionsSolved: progress.questionsCorrect,
      mockInterviewsCompleted: progress.mockInterviewsCompleted,
      totalPoints: progress.totalLearningPoints,
      streakDays: progress.streakDays,
      learningConsistency: Math.round(consistencyScore),
      rank: leaderboard?.rank || '--',
      hoursSpent: Math.round(progress.hoursSpent),
      lastActivityDate: progress.lastActivityDate
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== DAILY CHALLENGES ====================

// GET today's challenge
router.get('/daily-challenge', verifyToken, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let challenge = await DailyChallenge.findOne({ challengeDate: today }).lean();

    if (!challenge) {
      challenge = new DailyChallenge({
        challengeDate: today,
        codingProblems: [],
        interviewQuestions: [],
        description: 'Daily Challenge',
        totalPointsAvailable: 80,
        difficulty: 'Medium',
        isActive: true
      });
      await challenge.save();
    }

    res.json(challenge);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// COMPLETE daily challenge task (requires auth)
router.post('/daily-challenge/complete', verifyToken, async (req, res) => {
  try {
    const { taskId } = req.body;
    const userId = req.userId;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let progress = await UserDailyProgress.findOne({
      userId,
      date: today
    });

    if (!progress) {
      progress = new UserDailyProgress({
        userId,
        date: today,
        tasksCompleted: [taskId],
        pointsEarned: 50
      });
    } else {
      if (!progress.tasksCompleted.includes(taskId)) {
        progress.tasksCompleted.push(taskId);
        progress.pointsEarned += 50;
      }
    }

    await progress.save();

    // Update user learning points
    await UserLearningProgress.findOneAndUpdate(
      { userId },
      {
        $inc: { totalLearningPoints: 50 },
        lastActivityDate: new Date()
      },
      { upsert: true }
    );

    res.json({ success: true, pointsEarned: progress.pointsEarned });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== STUDY PLANS ====================

// GET user study plan
router.get('/study-plan', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const studyPlan = await StudyPlan.findOne({ userId })
      .populate('tasks.resourceId');

    if (!studyPlan) {
      return res.json({
        message: 'No active study plan. Generate one to get started!',
        studyPlan: null
      });
    }

    res.json(studyPlan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GENERATE study plan (requires auth)
router.post('/generate-study-plan', verifyToken, async (req, res) => {
  try {
    const { jobRole, duration = 12 } = req.body;
    const userId = req.userId;

    // Check existing plan
    let existingPlan = await StudyPlan.findOne({ userId });
    if (existingPlan) {
      return res.status(400).json({ error: 'Study plan already exists' });
    }

    // Get roadmap for job role
    const roadmap = await LearningRoadmap.findOne({ jobRole });
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found for this job role' });
    }

    // Generate tasks from roadmap
    const tasks = roadmap.stages.map((stage, idx) => ({
      taskId: `stage-${idx}`,
      name: stage.name,
      resourceId: null,
      completed: false
    }));

    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + duration * 30 * 24 * 60 * 60 * 1000);

    const studyPlan = new StudyPlan({
      userId,
      jobRole,
      duration,
      startDate,
      endDate,
      tasks,
      completionPercentage: 0
    });

    await studyPlan.save();

    // Update user progress
    await UserLearningProgress.findOneAndUpdate(
      { userId },
      { currentStudyPlan: studyPlan._id, targetJobRole: jobRole },
      { upsert: true }
    );

    res.json({
      success: true,
      message: 'Study plan generated successfully',
      studyPlan
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== RECOMMENDATIONS ====================

// GET personalized recommendations
router.get('/recommendations', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const progress = await UserLearningProgress.findOne({ userId });

    const targetRole = progress?.targetJobRole || 'Backend Developer';
    const skillGaps = await getSkillGaps(userId, targetRole);

    // Get recommended problems based on weak areas
    const recommendedProblems = await CodingProblem.find({ topic: skillGaps[0] })
      .limit(3);

    // Get recommended questions
    const recommendedQuestions = await InterviewQuestion.find({
      jobRole: targetRole,
      difficulty: 'intermediate'
    }).limit(3);

    // Get roadmap
    const roadmap = await LearningRoadmap.findOne({ jobRole: targetRole });

    res.json({
      roadmap,
      recommendedProblems,
      recommendedQuestions,
      skillGaps,
      message: `Based on your profile, focus on: ${skillGaps.join(', ')}`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Helper function for skill gap analysis
async function getSkillGaps(userId, jobRole) {
  try {
    const skillReqs = await JobSkillRequirements.findOne({ jobRole });
    if (!skillReqs) return ['Problem Solving', 'System Design'];

    // In real implementation, compare user skills with required skills
    return skillReqs.requiredSkills.slice(0, 3);
  } catch {
    return ['Problem Solving', 'System Design'];
  }
}

// SKILL GAP ANALYSIS
router.post('/skill-gap-analysis', verifyToken, async (req, res) => {
  try {
    const { jobRole } = req.body;
    const skillReqs = await JobSkillRequirements.findOne({ jobRole });

    if (!skillReqs) {
      return res.status(404).json({ error: 'Job role not found' });
    }

    res.json({
      jobRole,
      requiredSkills: skillReqs.requiredSkills,
      optionalSkills: skillReqs.optionalSkills,
      missingSkills: skillReqs.requiredSkills.slice(0, 3),
      recommendedLearningResources: [
        'Algorithm Design',
        'System Architecture',
        'Database Optimization'
      ]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== COMPANY GUIDES ====================

// GET company interview guides
router.get('/company-guides', async (req, res) => {
  try {
    const guides = await CompanyInterviewGuide.find();
    res.json({ guides, total: guides.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET specific company guide
router.get('/company-guides/:company', async (req, res) => {
  try {
    const guide = await CompanyInterviewGuide.findOne({
      companyName: req.params.company
    });
    if (!guide) return res.status(404).json({ error: 'Guide not found' });
    res.json(guide);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== READINESS SCORE ====================

// GET interview readiness score
router.get('/readiness-score', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const progress = await UserLearningProgress.findOne({ userId });

    if (!progress) {
      return res.json({ readinessScore: 0, level: 'Beginner' });
    }

    // Calculate readiness based on multiple factors
    const codingWeight = Math.min((progress.codingProblemsSolved / 20) * 100, 100);
    const questionWeight = Math.min((progress.questionsAttempted / 50) * 100, 100);
    const mockWeight = Math.min((progress.mockInterviewsCompleted / 10) * 100, 100);
    const consistencyWeight = progress.streakDays > 0 ? 100 : 0;

    const readinessScore = Math.round(
      (codingWeight * 0.25 + questionWeight * 0.35 + mockWeight * 0.25 + consistencyWeight * 0.15) / 100
    );

    let level = 'Beginner';
    if (readinessScore >= 80) level = 'Expert';
    else if (readinessScore >= 60) level = 'Advanced';
    else if (readinessScore >= 40) level = 'Intermediate';
    else if (readinessScore >= 20) level = 'Beginner';

    res.json({
      readinessScore,
      level,
      breakdown: {
        coding: Math.round(codingWeight),
        interviews: Math.round(questionWeight),
        mockInterviews: Math.round(mockWeight),
        consistency: progress.streakDays
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== STATS ====================

// GET user statistics
router.get('/stats', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const progress = await UserLearningProgress.findOne({ userId });

    if (!progress) {
      return res.json({
        totalPoints: 0,
        questionsAttempted: 0,
        codingProblemsSolved: 0,
        mockInterviewsCompleted: 0,
        streakDays: 0,
        sessions: 0
      });
    }

    res.json({
      totalPoints: progress.totalLearningPoints,
      questionsAttempted: progress.questionsAttempted,
      codingProblemsSolved: progress.codingProblemsSolved,
      mockInterviewsCompleted: progress.mockInterviewsCompleted,
      streakDays: progress.streakDays,
      sessions: progress.totalSessions,
      accuracyRate: Math.round(progress.accuracyRate),
      rank: progress.rank
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== CODE SUBMISSIONS HISTORY ====================

// GET user code submissions
router.get('/submissions', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const submissions = await CodeSubmission.find({ userId })
      .populate('problemId')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await CodeSubmission.countDocuments({ userId });

    res.json({
      submissions,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== ROADMAP PROGRESS ====================

// Track roadmap stage completion
router.post('/roadmap/:roadmapId/complete-stage', verifyToken, async (req, res) => {
  try {
    const { stageId } = req.body;
    const userId = req.userId;
    const roadmapId = req.params.roadmapId;

    let roadmapProgress = await RoadmapProgress.findOne({
      userId,
      roadmapId
    });

    if (!roadmapProgress) {
      roadmapProgress = new RoadmapProgress({
        userId,
        roadmapId,
        completedStages: [stageId],
        currentStage: parseInt(stageId) + 1,
        progressPercentage: 20,
        startedAt: new Date()
      });
    } else {
      if (!roadmapProgress.completedStages.includes(stageId)) {
        roadmapProgress.completedStages.push(stageId);
        roadmapProgress.currentStage = parseInt(stageId) + 1;
        roadmapProgress.progressPercentage = Math.min(
          (roadmapProgress.completedStages.length / 5) * 100,
          100
        );
      }
    }

    await roadmapProgress.save();

    // Award points
    await UserLearningProgress.findOneAndUpdate(
      { userId },
      {
        $inc: { totalLearningPoints: 40 },
        lastActivityDate: new Date()
      },
      { upsert: true }
    );

    res.json({
      success: true,
      message: 'Stage completed!',
      progressPercentage: roadmapProgress.progressPercentage,
      pointsAwarded: 40,
      roadmapProgress
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET roadmap progress
router.get('/roadmap/:roadmapId/progress', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const roadmapId = req.params.roadmapId;

    const progress = await RoadmapProgress.findOne({
      userId,
      roadmapId
    });

    if (!progress) {
      return res.json({
        roadmapId,
        completedStages: [],
        currentStage: 1,
        progressPercentage: 0,
        startedAt: null
      });
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== LEARNING SETTINGS ====================

// GET user learning settings
router.get('/settings', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    let settings = await UserLearningSettings.findOne({ userId });

    if (!settings) {
      settings = new UserLearningSettings({ userId });
      await settings.save();
    }

    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE user learning settings
router.post('/settings', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const {
      preferredJobRole,
      learningGoals,
      dailyPracticeReminder,
      autoStudyPlan,
      targetCompletionDate,
      preferredDifficulty,
      focusAreas,
      notificationSettings
    } = req.body;

    let settings = await UserLearningSettings.findOne({ userId });

    if (!settings) {
      settings = new UserLearningSettings({ userId });
    }

    if (preferredJobRole) settings.preferredJobRole = preferredJobRole;
    if (learningGoals) settings.learningGoals = learningGoals;
    if (dailyPracticeReminder !== undefined) settings.dailyPracticeReminder = dailyPracticeReminder;
    if (autoStudyPlan !== undefined) settings.autoStudyPlan = autoStudyPlan;
    if (targetCompletionDate) settings.targetCompletionDate = targetCompletionDate;
    if (preferredDifficulty) settings.preferredDifficulty = preferredDifficulty;
    if (focusAreas) settings.focusAreas = focusAreas;
    if (notificationSettings) settings.notificationSettings = notificationSettings;

    await settings.save();

    // Update user progress with job role
    if (preferredJobRole) {
      await UserLearningProgress.findOneAndUpdate(
        { userId },
        { targetJobRole: preferredJobRole },
        { upsert: true }
      );
    }

    res.json({
      success: true,
      message: 'Settings saved successfully',
      settings
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
