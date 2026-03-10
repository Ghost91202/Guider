// AI Routes
const express = require('express');
const router = express.Router();
const aiController = require('./ai.controller');
const { verifyToken } = require('../../middleware/auth');

// All AI routes require authentication
router.use(verifyToken);

// Roadmap endpoints
router.post('/generate-roadmap', aiController.generateRoadmap);
router.get('/user-roadmaps', aiController.getUserRoadmaps);

// Study Plan endpoints
router.post('/generate-study-plan', aiController.generateStudyPlan);

// Interview Questions endpoints
router.get('/interview-questions', aiController.getInterviewQuestions);

// Mock Interview endpoints
router.post('/mock-interview/start', aiController.startMockInterview);
router.post('/mock-interview/submit-response', aiController.submitInterviewResponse);
router.get('/mock-interview/session/:sessionId', aiController.getMockInterviewSession);

// Skill Gap Analysis endpoints
router.post('/skill-gap-analysis', aiController.analyzeSkillGaps);

// Career Advice endpoints
router.post('/career-advice', aiController.getCareerAdvice);

// Health check
router.get('/health', aiController.healthCheck);

// Test endpoint (remove in production)
router.get('/test', (req, res) => {
  res.json({
    message: 'AI service is working',
    userId: req.user._id,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
