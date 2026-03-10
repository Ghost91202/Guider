const mongoose = require('mongoose');

const MockInterviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    targetRole: {
      type: String,
      required: true
    },
    interviewType: {
      type: String,
      enum: ['Technical', 'Behavioral', 'HR', 'System Design', 'Full Interview'],
      default: 'Technical'
    },
    duration: {
      type: Number,
      default: 0 // in minutes
    },
    questions: [
      {
        questionId: mongoose.Schema.Types.ObjectId,
        question: String,
        candidateAnswer: String,
        aiEvaluation: {
          technicalAccuracy: { type: Number, min: 0, max: 100 },
          communicationClarity: { type: Number, min: 0, max: 100 },
          confidence: { type: Number, min: 0, max: 100 },
          feedback: String,
          suggestions: [String]
        },
        answerQuality: {
          type: Number,
          min: 0,
          max: 100
        }
      }
    ],
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    technicalAccuracy: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    communicationScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    confidenceScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    feedback: String,
    strengths: [String],
    areasToImprove: [String],
    recommendations: [String],
    status: {
      type: String,
      enum: ['In Progress', 'Completed', 'Failed'],
      default: 'In Progress'
    },
    company: {
      type: String,
      default: 'General'
    },
    pointsEarned: {
      type: Number,
      default: 0
    },
    isCompleted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('MockInterview', MockInterviewSchema);
