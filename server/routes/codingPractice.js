const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');

// Models
const CodingProblem = require('../models/CodingProblem');
const CodingSubmission = require('../models/CodingSubmission');
const CodingPracticeProgress = require('../models/CodingPracticeProgress');
const CodingLeaderboard = require('../models/CodingLeaderboard');
const DailyCodingChallenge = require('../models/DailyCodingChallenge');
const User = require('../models/User');

// Services
const CodeExecutionService = require('../services/CodeExecutionService');

// ==================== PROBLEM LIBRARY ====================

/**
 * GET all problems with filters
 * Query params: difficulty, category, limit, page, sortBy
 */
router.get('/problems', async (req, res) => {
  try {
    const {
      difficulty,
      category,
      search,
      companies,
      limit = 20,
      page = 1,
      sortBy = 'popularity'
    } = req.query;

    const filter = { isActive: true };
    if (difficulty) filter.difficulty = difficulty;
    if (category) filter.category = category;
    if (companies) filter.companies = { $in: [companies] };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;

    let query = CodingProblem.find(filter);

    switch (sortBy) {
      case 'difficulty':
        query = query.sort({ difficulty: 1 });
        break;
      case 'popularity':
        query = query.sort({ 'statistics.totalSubmissions': -1 });
        break;
      case 'acceptance':
        query = query.sort({ 'statistics.acceptanceRate': -1 });
        break;
      case 'newest':
        query = query.sort({ createdAt: -1 });
        break;
      default:
        query = query.sort({ 'statistics.totalSubmissions': -1 });
    }

    const total = await CodingProblem.countDocuments(filter);
    const problems = await query
      .skip(skip)
      .limit(parseInt(limit))
      .select('title difficulty category statistics.acceptanceRate statistics.totalSubmissions popularity');

    res.json({
      problems,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit),
      filters: { difficulty, category, companies }
    });
  } catch (error) {
    console.error('Error fetching problems:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET single problem
 */
router.get('/problems/:id', async (req, res) => {
  try {
    const problem = await CodingProblem.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    // Get user progress if authenticated
    let userProgress = null;
    if (req.user) {
      const submission = await CodingSubmission.findOne({
        userId: req.user._id,
        problemId: problem._id,
        isAccepted: true
      });
      userProgress = submission ? { solved: true, attempts: await CodingSubmission.countDocuments({
        userId: req.user._id,
        problemId: problem._id
      })} : null;
    }

    res.json({
      ...problem.toObject(),
      userProgress
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET problem statistics
 */
router.get('/problems/:id/stats', async (req, res) => {
  try {
    const problem = await CodingProblem.findById(req.params.id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    const submissions = await CodingSubmission.find({ problemId: problem._id });
    const accepted = submissions.filter(s => s.isAccepted);

    const stats = {
      totalSubmissions: submissions.length,
      totalAccepted: accepted.length,
      acceptanceRate: submissions.length > 0 ? Math.round((accepted.length / submissions.length) * 100) : 0,
      averageRuntime: submissions.length > 0
        ? Math.round(submissions.reduce((sum, s) => sum + (s.executionTime || 0), 0) / submissions.length)
        : 0,
      averageMemory: submissions.length > 0
        ? Math.round(submissions.reduce((sum, s) => sum + (s.memoryUsed || 0), 0) / submissions.length)
        : 0,
      difficulty: problem.difficulty,
      successRate: problem.statistics.acceptanceRate
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== CODE EXECUTION & SUBMISSION ====================

/**
 * Run code against test cases (without submission)
 */
router.post('/run/:problemId', verifyToken, async (req, res) => {
  try {
    const { code, language } = req.body;
    const problem = await CodingProblem.findById(req.params.problemId);

    if (!problem) return res.status(404).json({ error: 'Problem not found' });
    if (!code) return res.status(400).json({ error: 'Code is required' });

    // Use visible test cases for running
    const testCases = problem.visibleTestCases || problem.testCases || [];

    const execution = await CodeExecutionService.execute(code, language, testCases);

    res.json({
      success: execution.success,
      runtime: execution.testResults?.[0]?.runtime || 0,
      memory: execution.testResults?.[0]?.memory || 0,
      testResults: execution.testResults,
      totalTests: execution.totalTests,
      passedTests: execution.passedTests,
      error: execution.error
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Submit solution
 */
router.post('/submit/:problemId', verifyToken, async (req, res) => {
  try {
    const { code, language = 'JavaScript' } = req.body;
    const problemId = req.params.problemId;
    const userId = req.userId;

    const problem = await CodingProblem.findById(problemId);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    // Execute code against all test cases
    const allTestCases = [
      ...(problem.visibleTestCases || []),
      ...(problem.hiddenTestCases || [])
    ];

    const execution = await CodeExecutionService.execute(code, language, allTestCases);

    // Create submission record
    const submission = new CodingSubmission({
      userId,
      problemId,
      code,
      language,
      status: execution.success ? 'Accepted' : (execution.error?.includes('Time') ? 'Time Limit Exceeded' : execution.error?.includes('Compile') ? 'Compile Error' : 'Wrong Answer'),
      isAccepted: execution.success,
      acceptedAt: execution.success ? new Date() : null,
      testCaseResults: execution.testResults || [],
      testCasesPassed: execution.passedTests || 0,
      totalTestCases: execution.totalTests || allTestCases.length,
      executionTime: execution.testResults?.[0]?.runtime || 0,
      memoryUsed: execution.testResults?.[0]?.memory || 0,
      lineCount: code.split('\n').length,
      characterCount: code.length,
      errorMessage: execution.error || null,
      pointsEarned: execution.success ? 100 : 0,
      difficulty: problem.difficulty,
      category: problem.category
    });

    await submission.save();

    // Update problem statistics
    problem.statistics.totalSubmissions += 1;
    if (execution.success) {
      problem.statistics.totalAccepted += 1;
    } else if (execution.error?.includes('Runtime')) {
      problem.statistics.totalRuntimeError += 1;
    } else if (execution.error?.includes('Time')) {
      problem.statistics.totalTimeLimit += 1;
    } else {
      problem.statistics.totalWrongAnswer += 1;
    }

    // Update acceptance rate
    problem.statistics.acceptanceRate = Math.round(
      (problem.statistics.totalAccepted / problem.statistics.totalSubmissions) * 100
    );

    await problem.save();

    // Update user progress
    let progress = await CodingPracticeProgress.findOne({ userId });
    if (!progress) {
      progress = new CodingPracticeProgress({ userId });
    }

    if (execution.success) {
      const existingProblem = progress.problems.find(p => p.problemId.equals(problemId));
      if (!existingProblem) {
        progress.problemsSolved += 1;
        progress.problems.push({
          problemId,
          title: problem.title,
          difficulty: problem.difficulty,
          category: problem.category,
          accepted: true,
          acceptedAt: new Date()
        });
      }
    }
    progress.totalAttempts += 1;
    progress.problemsAttempted += 1;
    progress.totalPoints += submission.pointsEarned;
    progress.lastActivityAt = new Date();

    await progress.save();

    res.json({
      success: execution.success,
      submission: {
        id: submission._id,
        status: submission.status,
        runtime: submission.executionTime,
        memory: submission.memoryUsed,
        testsPassed: submission.testCasesPassed,
        totalTests: submission.totalTestCases,
        pointsEarned: submission.pointsEarned
      },
      testResults: execution.testResults,
      message: execution.success ? 'All tests passed!' : 'Some tests failed'
    });
  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ==================== PROGRESS TRACKING ====================

/**
 * GET user progress
 */
router.get('/progress', verifyToken, async (req, res) => {
  try {
    let progress = await CodingPracticeProgress.findOne({ userId: req.userId });

    if (!progress) {
      progress = new CodingPracticeProgress({ userId: req.userId });
      await progress.save();
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET user submission history
 */
router.get('/submissions', verifyToken, async (req, res) => {
  try {
    const { status, limit = 20, page = 1 } = req.query;
    const filter = { userId: req.userId };
    if (status) filter.status = status;

    const skip = (page - 1) * limit;
    const submissions = await CodingSubmission.find(filter)
      .populate('problemId', 'title difficulty category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await CodingSubmission.countDocuments(filter);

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

/**
 * GET specific submission details
 */
router.get('/submissions/:submissionId', verifyToken, async (req, res) => {
  try {
    const submission = await CodingSubmission.findOne({
      _id: req.params.submissionId,
      userId: req.userId
    }).populate('problemId');

    if (!submission) return res.status(404).json({ error: 'Submission not found' });

    res.json(submission);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== LEADERBOARD ====================

/**
 * GET global leaderboard
 */
router.get('/leaderboard/global', async (req, res) => {
  try {
    const { limit = 100, page = 1 } = req.query;
    const skip = (page - 1) * limit;

    const leaderboard = await CodingLeaderboard.find()
      .select('username avatar totalScore problemsSolved rank currentStreak')
      .sort({ totalScore: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET user ranking
 */
router.get('/leaderboard/rank/:userId', async (req, res) => {
  try {
    const userLeaderboard = await CodingLeaderboard.findOne({
      userId: req.params.userId
    });

    if (!userLeaderboard) return res.status(404).json({ error: 'User not found' });

    res.json({
      globalRank: userLeaderboard.globalRank,
      totalScore: userLeaderboard.totalScore,
      problemsSolved: userLeaderboard.problemsSolved,
      currentStreak: userLeaderboard.currentStreak,
      longestStreak: userLeaderboard.longestStreak
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== DAILY CHALLENGES ====================

/**
 * GET today's daily challenge
 */
router.get('/daily-challenge', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let dailyChallenge = await DailyCodingChallenge.findOne({
      date: today,
      isActive: true
    }).populate('problemId');

    if (!dailyChallenge) {
      // Create a new daily challenge
      const allProblems = await CodingProblem.find({ isActive: true });
      const randomProblem = allProblems[Math.floor(Math.random() * allProblems.length)];

      dailyChallenge = new DailyCodingChallenge({
        date: today,
        problemId: randomProblem._id,
        problemTitle: randomProblem.title,
        difficulty: randomProblem.difficulty,
        category: randomProblem.category,
        pointValue: randomProblem.difficulty === 'Hard' ? 150 : randomProblem.difficulty === 'Medium' ? 100 : 50
      });

      await dailyChallenge.save();
      await dailyChallenge.populate('problemId');
    }

    res.json({
      ...dailyChallenge.toObject(),
      pointValue: dailyChallenge.pointValue
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Submit daily challenge
 */
router.post('/daily-challenge/submit', verifyToken, async (req, res) => {
  try {
    const { code, language } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dailyChallenge = await DailyCodingChallenge.findOne({
      date: today
    }).populate('problemId');

    if (!dailyChallenge) return res.status(404).json({ error: 'No daily challenge today' });

    const submission = await CodingSubmission.findOne({
      userId: req.userId,
      problemId: dailyChallenge.problemId,
      createdAt: { $gte: today }
    });

    if (submission?.isAccepted) {
      return res.status(400).json({ error: 'Already solved today\'s challenge' });
    }

    // Execute and submit
    const result = await CodeExecutionService.execute(
      code,
      language,
      dailyChallenge.problemId.visibleTestCases || dailyChallenge.problemId.testCases || []
    );

    if (result.success) {
      // Award points
      const progress = await CodingPracticeProgress.findOne({ userId: req.userId });
      if (progress) {
        progress.totalPoints += dailyChallenge.pointValue;
        await progress.save();
      }

      // Add to leaderboard
      const participant = dailyChallenge.participants.find(p => p.userId.equals(req.userId));
      if (!participant) {
        dailyChallenge.participants.push({
          userId: req.userId,
          username: req.user?.username,
          status: 'Solved',
          solvedAt: new Date(),
          attempts: 1
        });
      }

      dailyChallenge.totalSuccesses += 1;
      dailyChallenge.successRate = Math.round(
        (dailyChallenge.totalSuccesses / dailyChallenge.totalAttempts) * 100
      );

      await dailyChallenge.save();
    }

    res.json({
      success: result.success,
      pointsEarned: result.success ? dailyChallenge.pointValue : 0,
      message: result.success ? 'Excellent! You solved today\'s challenge!' : 'Keep trying!'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== SOLUTIONS & DISCUSSIONS ====================

/**
 * GET community solutions
 */
router.get('/solutions/:problemId', async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;
    const skip = (page - 1) * limit;

    const problem = await CodingProblem.findById(req.params.problemId);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });

    const solutions = problem.solutions
      .sort((a, b) => b.upvotes - a.upvotes)
      .slice(skip, skip + parseInt(limit));

    res.json({
      solutions,
      total: problem.solutions.length,
      page: parseInt(page),
      limit: parseInt(limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
