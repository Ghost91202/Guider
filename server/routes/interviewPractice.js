const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const InterviewPractice = require('../models/InterviewPractice');
const InterviewQuestion = require('../models/InterviewQuestion');
const CodingChallenge = require('../models/CodingChallenge');
const MockInterview = require('../models/MockInterview');
const LearningPath = require('../models/LearningPath');
const DailyChallenge = require('../models/DailyChallenge');
const CodingSubmission = require('../models/CodingSubmission');
const SkillGap = require('../models/SkillGap');
const CompanyInterviewPrep = require('../models/CompanyInterviewPrep');
const User = require('../models/User');

// ============================================
// INTERVIEW PRACTICE DASHBOARD
// ============================================

// Get dashboard data
router.get('/dashboard', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;

    // Get or create interview practice record
    let practice = await InterviewPractice.findOne({ userId });
    if (!practice) {
      practice = new InterviewPractice({ userId });
      await practice.save();
    }

    // Get user stats
    const questionsAttempted = await InterviewQuestion.countDocuments();
    const codingProblems = await CodingChallenge.countDocuments();
    const mockInterviews = await MockInterview.countDocuments({ userId });

    // Get recommended questions based on role
    const recommendedQuestions = await InterviewQuestion.find({
      roleApplicability: practice.targetRole,
      isActive: true
    }).limit(5);

    // Get easy coding challenges
    const codingChallenges = await CodingChallenge.find({
      role: practice.targetRole,
      difficulty: { $in: ['Easy', 'Medium'] },
      isActive: true
    }).limit(5);

    // Get today's daily challenge
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayChallenge = await DailyChallenge.findOne({
      challengeDate: { $gte: today, $lt: tomorrow },
      isActive: true
    });

    // Calculate interview readiness score
    const readinessScore = Math.round(
      (practice.practiceScore * 0.3 +
        practice.codingAccuracy * 0.3 +
        practice.mockInterviewScore * 0.4) * 0.8
    );

    res.json({
      practice: {
        ...practice.toObject(),
        interviewReadinessScore: readinessScore
      },
      recommendedQuestions,
      codingChallenges,
      todayChallenge,
      stats: {
        questionsAttempted: practice.questionsAttempted,
        codingAccuracy: practice.codingAccuracy,
        mockInterviewScore: practice.mockInterviewScore,
        currentStreak: practice.currentStreak,
        totalPoints: practice.totalPoints
      }
    });
  } catch (err) {
    console.error('Error fetching dashboard data:', err);
    res.status(500).json({ message: 'Error fetching dashboard data' });
  }
});

// Update practice profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { targetRole, experienceLevel } = req.body;
    const userId = req.userId;

    let practice = await InterviewPractice.findOne({ userId });
    if (!practice) {
      practice = new InterviewPractice({ userId });
    }

    if (targetRole) practice.targetRole = targetRole;
    if (experienceLevel) practice.experienceLevel = experienceLevel;

    await practice.save();
    res.json({ message: 'Profile updated', practice });
  } catch (err) {
    console.error('Error updating practice profile:', err);
    res.status(500).json({ message: 'Error updating profile' });
  }
});

// ============================================
// INTERVIEW QUESTIONS
// ============================================

// Get all interview questions with filters
router.get('/questions', async (req, res) => {
  try {
    const { category, difficulty, role, page = 1, limit = 20 } = req.query;
    const filter = { isActive: true };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (role) filter.roleApplicability = role;

    const questions = await InterviewQuestion.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await InterviewQuestion.countDocuments(filter);

    res.json({
      questions,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (err) {
    console.error('Error fetching questions:', err);
    res.status(500).json({ message: 'Error fetching questions' });
  }
});

// Get single question
router.get('/questions/:id', async (req, res) => {
  try {
    const question = await InterviewQuestion.findById(req.params.id);
    if (!question) return res.status(404).json({ message: 'Question not found' });

    res.json(question);
  } catch (err) {
    console.error('Error fetching question:', err);
    res.status(500).json({ message: 'Error fetching question' });
  }
});

// ============================================
// CODING CHALLENGES
// ============================================

// Get coding challenges with filters
router.get('/coding-challenges', async (req, res) => {
  try {
    const { topic, difficulty, role, page = 1, limit = 20 } = req.query;
    const filter = { isActive: true };

    if (topic) filter.topic = topic;
    if (difficulty) filter.difficulty = difficulty;
    if (role) filter.role = role;

    const challenges = await CodingChallenge.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await CodingChallenge.countDocuments(filter);

    res.json({
      challenges,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (err) {
    console.error('Error fetching coding challenges:', err);
    res.status(500).json({ message: 'Error fetching challenges' });
  }
});

// Get single coding challenge
router.get('/coding-challenges/:id', async (req, res) => {
  try {
    const challenge = await CodingChallenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });

    res.json(challenge);
  } catch (err) {
    console.error('Error fetching challenge:', err);
    res.status(500).json({ message: 'Error fetching challenge' });
  }
});

// Submit coding solution
router.post('/coding-challenges/:id/submit', verifyToken, async (req, res) => {
  try {
    const { code, language } = req.body;
    const { id } = req.params;
    const userId = req.userId;

    const challenge = await CodingChallenge.findById(id);
    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });

    // Create submission record
    const submission = new CodingSubmission({
      userId,
      challengeId: id,
      code,
      language,
      status: 'Accepted', // In real implementation, would run tests
      testCasesPassed: challenge.testCases.length,
      totalTestCases: challenge.testCases.length,
      pointsEarned: difficulty === 'Hard' ? 50 : difficulty === 'Medium' ? 30 : 10,
      quality: 85
    });

    await submission.save();

    // Update practice record
    let practice = await InterviewPractice.findOne({ userId });
    if (!practice) {
      practice = new InterviewPractice({ userId });
    }
    practice.questionsAttempted += 1;
    practice.codingAccuracy = Math.min(
      100,
      ((practice.codingAccuracy * (practice.questionsAttempted - 1) + 85) /
        practice.questionsAttempted)
    );
    practice.totalPoints += submission.pointsEarned;
    await practice.save();

    // Update challenge stats
    challenge.attemptCount += 1;
    challenge.acceptedCount += 1;
    challenge.successRate = (challenge.acceptedCount / challenge.attemptCount) * 100;
    await challenge.save();

    res.json({
      message: 'Solution submitted successfully',
      submission,
      pointsEarned: submission.pointsEarned
    });
  } catch (err) {
    console.error('Error submitting solution:', err);
    res.status(500).json({ message: 'Error submitting solution' });
  }
});

// ============================================
// MOCK INTERVIEWS
// ============================================

// Create mock interview
router.post('/mock-interview', verifyToken, async (req, res) => {
  try {
    const { targetRole, interviewType, company } = req.body;
    const userId = req.userId;

    // Get random questions for interview
    const numQuestions = interviewType === 'Full Interview' ? 5 : 3;
    const questions = await InterviewQuestion.find({
      roleApplicability: targetRole,
      isActive: true
    }).limit(numQuestions);

    const mockInterview = new MockInterview({
      userId,
      targetRole,
      interviewType,
      company,
      questions: questions.map(q => ({ questionId: q._id, question: q.question }))
    });

    await mockInterview.save();

    res.json({
      message: 'Mock interview created',
      mockInterview: {
        ...mockInterview.toObject(),
        questions: questions.map(q => ({ questionId: q._id, question: q.question }))
      }
    });
  } catch (err) {
    console.error('Error creating mock interview:', err);
    res.status(500).json({ message: 'Error creating mock interview' });
  }
});

// Submit mock interview answer
router.post('/mock-interview/:id/submit-answer', verifyToken, async (req, res) => {
  try {
    const { questionIndex, answer } = req.body;
    const { id } = req.params;
    const userId = req.userId;

    const mockInterview = await MockInterview.findById(id);
    if (!mockInterview) return res.status(404).json({ message: 'Interview not found' });
    if (mockInterview.userId.toString() !== userId)
      return res.status(403).json({ message: 'Unauthorized' });

    if (questionIndex < 0 || questionIndex >= mockInterview.questions.length) {
      return res.status(400).json({ message: 'Invalid question index' });
    }

    // Simulate AI evaluation
    mockInterview.questions[questionIndex].candidateAnswer = answer;
    mockInterview.questions[questionIndex].aiEvaluation = {
      technicalAccuracy: Math.floor(Math.random() * 40 + 60),
      communicationClarity: Math.floor(Math.random() * 40 + 60),
      confidence: Math.floor(Math.random() * 40 + 60),
      feedback:
        'Good response. You provided a solid understanding of the topic.',
      suggestions: [
        'Try to provide more specific examples',
        'Improve the explanation of edge cases'
      ]
    };
    mockInterview.questions[questionIndex].answerQuality = Math.floor(
      Math.random() * 40 + 60
    );

    await mockInterview.save();

    res.json({
      message: 'Answer submitted',
      evaluation: mockInterview.questions[questionIndex].aiEvaluation
    });
  } catch (err) {
    console.error('Error submitting answer:', err);
    res.status(500).json({ message: 'Error submitting answer' });
  }
});

// Complete mock interview
router.post('/mock-interview/:id/complete', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const mockInterview = await MockInterview.findById(id);
    if (!mockInterview) return res.status(404).json({ message: 'Interview not found' });
    if (mockInterview.userId.toString() !== userId)
      return res.status(403).json({ message: 'Unauthorized' });

    // Calculate overall score
    const evaluations = mockInterview.questions.map(q => q.aiEvaluation).filter(e => e);
    if (evaluations.length === 0) {
      return res.status(400).json({ message: 'No questions answered' });
    }

    const avgTechnical = Math.round(
      evaluations.reduce((sum, e) => sum + e.technicalAccuracy, 0) / evaluations.length
    );
    const avgCommunication = Math.round(
      evaluations.reduce((sum, e) => sum + e.communicationClarity, 0) /
        evaluations.length
    );
    const avgConfidence = Math.round(
      evaluations.reduce((sum, e) => sum + e.confidence, 0) / evaluations.length
    );
    const overallScore = Math.round((avgTechnical + avgCommunication + avgConfidence) / 3);

    mockInterview.status = 'Completed';
    mockInterview.isCompleted = true;
    mockInterview.overallScore = overallScore;
    mockInterview.technicalAccuracy = avgTechnical;
    mockInterview.communicationScore = avgCommunication;
    mockInterview.confidenceScore = avgConfidence;
    mockInterview.feedback =
      'Great interview! You demonstrated strong problem-solving skills.';
    mockInterview.strengths = [
      'Clear communication',
      'Problem-solving approach',
      'Technical understanding'
    ];
    mockInterview.areasToImprove = [
      'Provide more detailed examples',
      'Discuss edge cases more thoroughly'
    ];
    mockInterview.recommendations = [
      'Practice more on System Design',
      'Review Data Structures'
    ];
    mockInterview.pointsEarned = Math.round(overallScore * 5);

    await mockInterview.save();

    // Update practice record
    let practice = await InterviewPractice.findOne({ userId });
    if (!practice) {
      practice = new InterviewPractice({ userId });
    }
    practice.mockInterviewScore = Math.round(
      (practice.mockInterviewScore * practice.questionsAttempted + overallScore) /
        (practice.questionsAttempted + 1)
    );
    practice.totalPoints += mockInterview.pointsEarned;
    practice.questionsAttempted += 1;
    await practice.save();

    res.json({
      message: 'Interview completed',
      mockInterview,
      score: overallScore,
      pointsEarned: mockInterview.pointsEarned
    });
  } catch (err) {
    console.error('Error completing interview:', err);
    res.status(500).json({ message: 'Error completing interview' });
  }
});

// Get user's mock interviews
router.get('/mock-interviews', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const { page = 1, limit = 20 } = req.query;

    const interviews = await MockInterview.find({ userId })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await MockInterview.countDocuments({ userId });

    res.json({
      interviews,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (err) {
    console.error('Error fetching interviews:', err);
    res.status(500).json({ message: 'Error fetching interviews' });
  }
});

// ============================================
// LEARNING PATHS
// ============================================

// Get learning paths
router.get('/learning-paths', async (req, res) => {
  try {
    const { targetRole, page = 1, limit = 10 } = req.query;
    const filter = { isActive: true };

    if (targetRole) filter.targetRole = targetRole;

    const paths = await LearningPath.find(filter)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await LearningPath.countDocuments(filter);

    res.json({
      paths,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (err) {
    console.error('Error fetching learning paths:', err);
    res.status(500).json({ message: 'Error fetching learning paths' });
  }
});

// Get single learning path
router.get('/learning-paths/:id', async (req, res) => {
  try {
    const path = await LearningPath.findById(req.params.id);
    if (!path) return res.status(404).json({ message: 'Learning path not found' });

    res.json(path);
  } catch (err) {
    console.error('Error fetching learning path:', err);
    res.status(500).json({ message: 'Error fetching learning path' });
  }
});

// Start learning path
router.post('/learning-paths/:id/start', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const path = await LearningPath.findById(id);
    if (!path) return res.status(404).json({ message: 'Learning path not found' });

    // Create a user-specific copy
    const userPath = new LearningPath({
      ...path.toObject(),
      _id: undefined,
      userId,
      startDate: new Date(),
      targetCompletionDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    });

    await userPath.save();

    // Update practice record
    let practice = await InterviewPractice.findOne({ userId });
    if (!practice) {
      practice = new InterviewPractice({ userId });
    }
    practice.currentLearningModule = userPath._id;
    practice.learningPathProgress = 0;
    await practice.save();

    res.json({ message: 'Learning path started', path: userPath });
  } catch (err) {
    console.error('Error starting learning path:', err);
    res.status(500).json({ message: 'Error starting learning path' });
  }
});

// Update learning path progress
router.put('/learning-paths/:id/progress', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { stageIndex, progress } = req.body;
    const userId = req.userId;

    const path = await LearningPath.findOne({ _id: id, userId });
    if (!path) return res.status(404).json({ message: 'Learning path not found' });

    if (stageIndex >= 0 && stageIndex < path.stages.length) {
      path.stages[stageIndex].isCompleted = true;
      path.stages[stageIndex].completedDate = new Date();
    }

    path.currentStageIndex = Math.min(stageIndex + 1, path.stages.length - 1);
    path.overallProgress = Math.round(
      ((stageIndex + 1) / path.stages.length) * 100
    );

    if (path.overallProgress === 100) {
      path.isCompleted = true;
      path.completedDate = new Date();
    }

    await path.save();

    res.json({ message: 'Progress updated', path });
  } catch (err) {
    console.error('Error updating progress:', err);
    res.status(500).json({ message: 'Error updating progress' });
  }
});

// ============================================
// DAILY CHALLENGES
// ============================================

// Get today's daily challenge
router.get('/daily-challenge', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const challenge = await DailyChallenge.findOne({
      challengeDate: { $gte: today, $lt: tomorrow },
      isActive: true
    })
      .populate('codingProblems')
      .populate('interviewQuestions');

    if (!challenge) {
      // Create default daily challenge
      const defaultChallenge = new DailyChallenge({
        challengeDate: today,
        description: 'Daily Interview Preparation Challenge',
        totalPointsAvailable: 100,
        difficulty: 'Medium',
        theme: 'General'
      });
      await defaultChallenge.save();
      return res.json(defaultChallenge);
    }

    res.json(challenge);
  } catch (err) {
    console.error('Error fetching daily challenge:', err);
    res.status(500).json({ message: 'Error fetching daily challenge' });
  }
});

// Complete daily challenge
router.post('/daily-challenge/complete', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const challenge = await DailyChallenge.findOne({
      challengeDate: { $gte: today, $lt: tomorrow },
      isActive: true
    });

    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });

    // Mark as completed
    const existingCompletion = challenge.completedBy.find(
      c => c.userId.toString() === userId
    );

    if (!existingCompletion) {
      challenge.completedBy.push({
        userId,
        pointsEarned: challenge.totalPointsAvailable,
        completedAt: new Date()
      });
      await challenge.save();
    }

    // Update practice record
    let practice = await InterviewPractice.findOne({ userId });
    if (!practice) {
      practice = new InterviewPractice({ userId });
    }

    const today2 = new Date();
    const yesterday = new Date(today2);
    yesterday.setDate(yesterday.getDate() - 1);

    if (
      practice.lastPracticeDate &&
      practice.lastPracticeDate.toDateString() === yesterday.toDateString()
    ) {
      practice.currentStreak += 1;
    } else if (!practice.lastPracticeDate) {
      practice.currentStreak = 1;
    } else {
      practice.currentStreak = 1;
    }

    if (practice.currentStreak > practice.bestStreak) {
      practice.bestStreak = practice.currentStreak;
    }

    practice.lastPracticeDate = new Date();
    practice.dailyChallengesCompleted += 1;
    practice.totalPoints += challenge.totalPointsAvailable;
    await practice.save();

    res.json({
      message: 'Daily challenge completed',
      pointsEarned: challenge.totalPointsAvailable,
      currentStreak: practice.currentStreak,
      totalPoints: practice.totalPoints
    });
  } catch (err) {
    console.error('Error completing daily challenge:', err);
    res.status(500).json({ message: 'Error completing daily challenge' });
  }
});

// ============================================
// LEADERBOARD
// ============================================

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const { period = 'weekly', limit = 100 } = req.query;

    const practitioners = await InterviewPractice.find()
      .sort({ totalPoints: -1 })
      .limit(limit)
      .populate('userId', 'name email profilePicture');

    // Add rank
    const leaderboard = practitioners.map((p, index) => ({
      ...p.toObject(),
      rank: index + 1
    }));

    res.json({ leaderboard, total: leaderboard.length });
  } catch (err) {
    console.error('Error fetching leaderboard:', err);
    res.status(500).json({ message: 'Error fetching leaderboard' });
  }
});

// Get user's leaderboard position
router.get('/leaderboard/position', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId, 'name email profilePicture');
    const practice = await InterviewPractice.findOne({ userId });

    const rank = await InterviewPractice.countDocuments({
      totalPoints: { $gt: practice.totalPoints }
    });

    res.json({
      user,
      practice,
      rank: rank + 1,
      totalUsers: await InterviewPractice.countDocuments()
    });
  } catch (err) {
    console.error('Error fetching position:', err);
    res.status(500).json({ message: 'Error fetching position' });
  }
});

// ============================================
// SKILL GAP ANALYSIS
// ============================================

// Analyze skill gap
router.post('/skill-gap/analyze', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    const { targetRole, userSkills } = req.body;

    // Get required skills for role
    const requiredSkillsByRole = {
      'Frontend Developer': [
        { skill: 'HTML', requiredProficiency: 80, importance: 'Critical' },
        { skill: 'CSS', requiredProficiency: 80, importance: 'Critical' },
        { skill: 'JavaScript', requiredProficiency: 90, importance: 'Critical' },
        { skill: 'React', requiredProficiency: 85, importance: 'High' },
        { skill: 'REST API', requiredProficiency: 70, importance: 'High' },
        { skill: 'Git', requiredProficiency: 70, importance: 'Medium' },
        { skill: 'Testing', requiredProficiency: 70, importance: 'Medium' }
      ],
      'Backend Developer': [
        { skill: 'Node.js', requiredProficiency: 85, importance: 'Critical' },
        { skill: 'Database Design', requiredProficiency: 80, importance: 'Critical' },
        { skill: 'SQL', requiredProficiency: 85, importance: 'Critical' },
        { skill: 'REST API', requiredProficiency: 90, importance: 'Critical' },
        { skill: 'System Design', requiredProficiency: 75, importance: 'High' },
        { skill: 'Docker', requiredProficiency: 70, importance: 'High' },
        { skill: 'Authentication', requiredProficiency: 75, importance: 'High' }
      ],
      'Full Stack Developer': [
        { skill: 'JavaScript', requiredProficiency: 90, importance: 'Critical' },
        { skill: 'React', requiredProficiency: 85, importance: 'Critical' },
        { skill: 'Node.js', requiredProficiency: 85, importance: 'Critical' },
        { skill: 'Database Design', requiredProficiency: 80, importance: 'Critical' },
        { skill: 'REST API', requiredProficiency: 85, importance: 'Critical' },
        { skill: 'HTML/CSS', requiredProficiency: 80, importance: 'High' },
        { skill: 'DevOps', requiredProficiency: 60, importance: 'Medium' }
      ]
    };

    const required = requiredSkillsByRole[targetRole] || [];

    // Calculate missing skills
    const missingSkills = required
      .filter(
        req =>
          !userSkills.some(us => us.skill.toLowerCase() === req.skill.toLowerCase())
      )
      .map(skill => ({
        ...skill,
        estimatedHoursToLearn: skill.importance === 'Critical' ? 40 : 20
      }));

    // Calculate skill match
    const skillMatchPercentage = Math.round(
      ((required.length - missingSkills.length) / required.length) * 100
    );

    const skillGap = new SkillGap({
      userId,
      targetRole,
      userSkills,
      requiredSkills: required,
      missingSkills,
      skillMatchPercentage,
      readinessScore: skillMatchPercentage * 0.8,
      recommendations: [
        `Focus on learning the ${missingSkills.length} missing critical skills`,
        'Complete practice problems for each missing skill',
        'Build projects that demonstrate your skills'
      ],
      lastAnalyzedAt: new Date()
    });

    await skillGap.save();

    res.json({ skillGap });
  } catch (err) {
    console.error('Error analyzing skill gap:', err);
    res.status(500).json({ message: 'Error analyzing skill gap' });
  }
});

// Get skill gap analysis
router.get('/skill-gap/:id', verifyToken, async (req, res) => {
  try {
    const skillGap = await SkillGap.findById(req.params.id);
    if (!skillGap) return res.status(404).json({ message: 'Skill gap not found' });

    res.json(skillGap);
  } catch (err) {
    console.error('Error fetching skill gap:', err);
    res.status(500).json({ message: 'Error fetching skill gap' });
  }
});

// ============================================
// COMPANY INTERVIEW PREP
// ============================================

// Get all company interview prep guides
router.get('/company-prep', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const companies = await CompanyInterviewPrep.find({ isActive: true })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ averageRating: -1 });

    const total = await CompanyInterviewPrep.countDocuments({ isActive: true });

    res.json({
      companies,
      total,
      pages: Math.ceil(total / limit),
      currentPage: page
    });
  } catch (err) {
    console.error('Error fetching company prep:', err);
    res.status(500).json({ message: 'Error fetching company prep' });
  }
});

// Get single company prep guide
router.get('/company-prep/:id', async (req, res) => {
  try {
    const company = await CompanyInterviewPrep.findById(req.params.id)
      .populate('commonQuestions')
      .populate('commonCodingProblems');

    if (!company) return res.status(404).json({ message: 'Company prep not found' });

    res.json(company);
  } catch (err) {
    console.error('Error fetching company prep:', err);
    res.status(500).json({ message: 'Error fetching company prep' });
  }
});

module.exports = router;
