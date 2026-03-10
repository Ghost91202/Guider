// AI Controller - Handles business logic for AI operations
const AIService = require('./ai.service');
const AIRoadmap = require('../../models/AIRoadmap');
const StudyPlan = require('../../models/StudyPlan');
const MockInterviewSession = require('../../models/MockInterviewSession');
const AISkillGapAnalysis = require('../../models/AISkillGapAnalysis');
const AIRecommendation = require('../../models/AIRecommendation');
const AIChatMessage = require('../../models/AIChatMessage');
const InterviewQuestion = require('../../models/InterviewQuestion');
const User = require('../../models/User');

/**
 * Generate Career Roadmap
 */
exports.generateRoadmap = async (req, res) => {
  try {
    const { targetRole, skillLevel, timeline, context } = req.body;
    const userId = req.user._id;

    // Validate input
    if (!targetRole || !skillLevel || !timeline) {
      return res.status(400).json({
        message: 'Missing required fields: targetRole, skillLevel, timeline'
      });
    }

    // Call AI service to generate
    console.log('[Controller] Generating roadmap via AI');
    const aiResponse = await AIService.generateCareerRoadmap(
      targetRole,
      skillLevel,
      timeline,
      context
    );

    if (aiResponse.error) {
      return res.status(500).json({
        message: 'Error generating roadmap',
        error: aiResponse.error,
        raw: aiResponse.raw
      });
    }

    // Return generated data directly (skip DB save for now)
    res.json({
      message: 'Roadmap generated successfully',
      roadmap: aiResponse,
      fromCache: false,
      note: 'Data generated and sent to client'
    });
  } catch (error) {
    console.error('[Controller] Error generating roadmap:', error);
    res.status(500).json({
      message: 'Error generating roadmap',
      error: error.message
    });
  }
};

/**
 * Get User Roadmaps
 */
exports.getUserRoadmaps = async (req, res) => {
  try {
    const userId = req.user._id;
    const roadmaps = await AIRoadmap.find({ userId, isActive: true })
      .sort({ generatedAt: -1 });

    res.json({
      message: 'Roadmaps retrieved',
      roadmaps,
      total: roadmaps.length
    });
  } catch (error) {
    console.error('[Controller] Error fetching roadmaps:', error);
    res.status(500).json({
      message: 'Error fetching roadmaps',
      error: error.message
    });
  }
};

/**
 * Generate Study Plan
 */
exports.generateStudyPlan = async (req, res) => {
  try {
    const { targetRole, missingSkills, weeklyHours, learningStyle } = req.body;
    const userId = req.user._id;

    // Validate
    if (!targetRole || !missingSkills || !weeklyHours) {
      return res.status(400).json({
        message: 'Missing required fields: targetRole, missingSkills, weeklyHours'
      });
    }

    // Generate via AI
    console.log('[Controller] Generating study plan via AI');
    const aiResponse = await AIService.generateStudyPlan(
      targetRole,
      missingSkills,
      weeklyHours,
      learningStyle || 'Mixed'
    );

    if (aiResponse.error) {
      return res.status(500).json({
        message: 'Error generating study plan',
        error: aiResponse.error
      });
    }

    // Return generated data directly (skip DB save for now)
    res.json({
      message: 'Study plan generated successfully',
      studyPlan: aiResponse,
      fromCache: false,
      note: 'Data generated and sent to client'
    });
  } catch (error) {
    console.error('[Controller] Error generating study plan:', error);
    res.status(500).json({
      message: 'Error generating study plan',
      error: error.message
    });
  }
};

/**
 * Get Interview Questions
 */
exports.getInterviewQuestions = async (req, res) => {
  try {
    const { jobRole, count = 10, difficulty = 'Medium', type = 'Mixed' } = req.query;
    const userId = req.user._id;

    if (!jobRole) {
      return res.status(400).json({ message: 'jobRole is required' });
    }

    // Try to get from database first
    let questions = await InterviewQuestion.find({
      jobRole,
      difficulty,
      isActive: true
    }).limit(parseInt(count));

    // If not enough in database, generate via AI
    if (questions.length < count) {
      console.log('[Controller] Generating interview questions via AI');
      const aiQuestions = await AIService.generateInterviewQuestions(
        jobRole,
        Math.max(count - questions.length, count),
        difficulty,
        type
      );

      if (!aiQuestions.error) {
        // Save to database
        const newQuestions = aiQuestions.map(q => new InterviewQuestion({
          jobRole,
          questionType: q.questionType,
          category: q.category,
          difficulty: q.difficulty,
          question: q.question,
          sampleAnswer: q.sampleAnswer,
          keyPoints: q.keyPoints,
          tips: q.tips,
          commonMistakes: q.commonMistakes,
          aiGenerated: true
        }));

        await InterviewQuestion.insertMany(newQuestions);
        questions = questions.concat(newQuestions.map(q => q.toObject()));
      }
    }

    res.json({
      message: 'Interview questions retrieved',
      questions: questions.slice(0, count),
      total: questions.length
    });
  } catch (error) {
    console.error('[Controller] Error fetching interview questions:', error);
    res.status(500).json({
      message: 'Error fetching interview questions',
      error: error.message
    });
  }
};

/**
 * Start Mock Interview Session
 */
exports.startMockInterview = async (req, res) => {
  try {
    const { jobRole, interviewType = 'Mixed', difficulty = 'Medium' } = req.body;
    const userId = req.user._id;

    if (!jobRole) {
      return res.status(400).json({ message: 'jobRole is required' });
    }

    // Create session
    const session = new MockInterviewSession({
      userId,
      jobRole,
      interviewType,
      difficulty,
      questions: [],
      status: 'in_progress'
    });

    await session.save();

    // Generate first question
    const firstQuestion = await AIService.generateMockInterviewQuestion(
      jobRole,
      interviewType,
      difficulty
    );

    if (!firstQuestion.error) {
      session.questions.push({
        questionId: 1,
        ...firstQuestion
      });
      session.totalQuestions = 5; // Default 5 questions per session
      await session.save();
    }

    res.json({
      message: 'Mock interview session started',
      sessionId: session._id,
      session
    });
  } catch (error) {
    console.error('[Controller] Error starting mock interview:', error);
    res.status(500).json({
      message: 'Error starting mock interview',
      error: error.message
    });
  }
};

/**
 * Submit Mock Interview Response
 */
exports.submitInterviewResponse = async (req, res) => {
  try {
    const { sessionId, questionId, response } = req.body;

    if (!sessionId || questionId === undefined || !response) {
      return res.status(400).json({
        message: 'Missing required fields: sessionId, questionId, response'
      });
    }

    // Find session
    const session = await MockInterviewSession.findById(sessionId);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Find question in session
    const question = session.questions[questionId - 1];
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    // Store response
    question.userResponse = response;
    question.responseReceivedAt = new Date();

    // Evaluate response
    const evaluation = await AIService.evaluateMockInterviewResponse(
      question.question,
      response,
      question.sampleAnswer,
      session.jobRole,
      question.category
    );

    // Store evaluation
    if (!session.analysis) {
      session.analysis = {};
    }

    session.analysis.technicalCorrectness = evaluation.technicalCorrectness;
    session.analysis.clarity = evaluation.clarity;
    session.analysis.confidence = evaluation.confidence;
    session.analysis.overallScore = evaluation.overallScore;
    session.analysis.strengths = evaluation.strengths;
    session.analysis.areasForImprovement = evaluation.areasForImprovement;
    session.analysis.recommendations = evaluation.recommendations;

    // Generate next question if there are more
    if (questionId < session.totalQuestions) {
      const previousQuestions = session.questions.map(q => q.question);
      const nextQuestion = await AIService.generateMockInterviewQuestion(
        session.jobRole,
        session.interviewType,
        session.difficulty,
        previousQuestions
      );

      if (!nextQuestion.error) {
        session.questions.push({
          questionId: questionId + 1,
          ...nextQuestion
        });
      }
    } else {
      // Interview completed
      session.status = 'completed';
      session.endTime = new Date();
      session.duration = Math.round((session.endTime - session.startTime) / 60000);
    }

    session.answeredQuestions = (session.answeredQuestions || 0) + 1;
    await session.save();

    res.json({
      message: 'Response evaluated',
      evaluation,
      nextQuestionId: questionId < session.totalQuestions ? questionId + 1 : null,
      sessionComplete: session.status === 'completed'
    });
  } catch (error) {
    console.error('[Controller] Error submitting interview response:', error);
    res.status(500).json({
      message: 'Error submitting response',
      error: error.message
    });
  }
};

/**
 * Get Mock Interview Session
 */
exports.getMockInterviewSession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const session = await MockInterviewSession.findById(sessionId);
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    res.json({
      message: 'Session retrieved',
      session
    });
  } catch (error) {
    console.error('[Controller] Error fetching session:', error);
    res.status(500).json({
      message: 'Error fetching session',
      error: error.message
    });
  }
};

/**
 * Analyze Skill Gaps
 */
exports.analyzeSkillGaps = async (req, res) => {
  try {
    const { candidateSkills, targetJobRole, jobRequirements } = req.body;
    const userId = req.user._id;

    if (!candidateSkills || !targetJobRole) {
      return res.status(400).json({
        message: 'Missing required fields: candidateSkills, targetJobRole'
      });
    }

    // Generate analysis
    console.log('[Controller] Analyzing skill gaps via AI');
    const aiAnalysis = await AIService.analyzeSkillGaps(
      candidateSkills,
      targetJobRole,
      jobRequirements
    );

    if (aiAnalysis.error) {
      return res.status(500).json({
        message: 'Error analyzing skill gaps',
        error: aiAnalysis.error
      });
    }

    // Return generated data directly (skip DB save for now)
    res.json({
      message: 'Skill gap analysis completed',
      analysis: aiAnalysis,
      fromCache: false,
      note: 'Data generated and sent to client'
    });
  } catch (error) {
    console.error('[Controller] Error analyzing skill gaps:', error);
    res.status(500).json({
      message: 'Error analyzing skill gaps',
      error: error.message
    });
  }
};

/**
 * Career Advice - Chat with AI
 */
exports.getCareerAdvice = async (req, res) => {
  try {
    const { question, context, sessionId } = req.body;
    const userId = req.user._id;

    if (!question) {
      return res.status(400).json({ message: 'question is required' });
    }

    // Get user profile for context
    const user = await User.findById(userId);
    const userContext = {
      currentRole: user?.currentRole || 'Not specified',
      targetRole: user?.targetRole || context?.targetRole || 'Not specified',
      yearsOfExperience: user?.yearsOfExperience || 0,
      skillLevel: user?.skillLevel || context?.skillLevel || 'Intermediate'
    };

    // Get advice
    console.log('[Controller] Getting career advice via AI');
    const advice = await AIService.getCareerAdvice(question, userContext);

    // Save message
    const message = new AIChatMessage({
      userId,
      sessionId: sessionId || new Date().getTime().toString(),
      userMessage: {
        text: question,
        intent: 'ask_for_advice'
      },
      aiResponse: {
        text: advice,
        type: 'direct_answer',
        confidence: 85
      },
      context: userContext,
      aiProvider: 'groq'
    });

    await message.save();

    res.json({
      message: 'Career advice generated',
      advice,
      messageId: message._id,
      sessionId: message.sessionId
    });
  } catch (error) {
    console.error('[Controller] Error getting career advice:', error);
    res.status(500).json({
      message: 'Error getting career advice',
      error: error.message
    });
  }
};

/**
 * Get AI Health Status
 */
exports.healthCheck = async (req, res) => {
  try {
    const health = await AIService.healthCheck();
    res.json(health);
  } catch (error) {
    console.error('[Controller] Health check failed:', error);
    res.status(500).json({
      status: 'unhealthy',
      error: error.message
    });
  }
};
