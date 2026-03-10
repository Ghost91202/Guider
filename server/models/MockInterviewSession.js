const mongoose = require('mongoose');

// AI Mock Interview Session Schema
const mockInterviewSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  jobRole: {
    type: String,
    required: true,
    index: true
  },
  interviewType: {
    type: String,
    enum: ['Technical', 'Behavioral', 'Mixed'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard', 'Expert'],
    default: 'Medium'
  },

  // Session Content
  questions: [{
    questionId: Number,
    question: String,
    category: String, // 'Technical', 'Behavioral', 'System Design'
    difficulty: String,
    sampleAnswer: String,
    keyPoints: [String],
    tips: [String],
    userResponse: String,
    responseReceivedAt: Date
  }],

  // AI Analysis & Feedback
  analysis: {
    technicalCorrectness: { score: Number, feedback: String },
    clarity: { score: Number, feedback: String },
    confidence: { score: Number, feedback: String },
    communication: { score: Number, feedback: String },
    completeness: { score: Number, feedback: String },
    overallScore: Number,
    strengths: [String],
    areasForImprovement: [String],
    recommendations: [String]
  },

  // Session Metadata
  startTime: {
    type: Date,
    default: Date.now
  },
  endTime: Date,
  duration: Number, // in minutes
  totalQuestions: Number,
  answeredQuestions: { type: Number, default: 0 },

  // Performance Metrics
  metrics: {
    averageResponseTime: Number, // seconds
    clarityScore: { type: Number, min: 0, max: 100 },
    technicalScore: { type: Number, min: 0, max: 100 },
    confidentScore: { type: Number, min: 0, max: 100 },
    overallPerformance: { type: Number, min: 0, max: 100 }
  },

  // Metadata
  aiProvider: {
    type: String,
    enum: ['groq', 'ollama', 'together-ai'],
    default: 'groq'
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },

  // Follow-up Recommendations
  followUpRecommendations: {
    topicsToRevisit: [String],
    suggestedProjects: [String],
    suggestedResources: [String],
    nextSteps: [String]
  },

  isRecorded: { type: Boolean, default: false },
  recordingUrl: String,

  status: {
    type: String,
    enum: ['in_progress', 'completed', 'abandoned'],
    default: 'in_progress'
  }
});

mockInterviewSessionSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.models.MockInterviewSession || mongoose.model('MockInterviewSession', mockInterviewSessionSchema);
