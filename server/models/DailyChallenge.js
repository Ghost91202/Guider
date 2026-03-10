const mongoose = require('mongoose');

const DailyChallengeSchema = new mongoose.Schema(
  {
    challengeDate: {
      type: Date,
      required: true,
      index: true
    },
    codingProblems: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CodingChallenge'
      }
    ],
    interviewQuestions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'InterviewQuestion'
      }
    ],
    mockInterview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MockInterview'
    },
    description: String,
    totalPointsAvailable: {
      type: Number,
      default: 100
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium'
    },
    completedBy: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        pointsEarned: Number,
        completedAt: Date
      }
    ],
    isActive: {
      type: Boolean,
      default: true
    },
    theme: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('DailyChallenge', DailyChallengeSchema);
