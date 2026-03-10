const mongoose = require('mongoose');

const DailyCodingChallengeSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true,
      unique: true,
      index: true
    },
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CodingProblem',
      required: true
    },
    problemTitle: String,
    difficulty: String,
    category: String,
    pointValue: {
      type: Number,
      default: 100
    },

    // Statistics
    totalAttempts: {
      type: Number,
      default: 0
    },
    totalSuccesses: {
      type: Number,
      default: 0
    },
    successRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    // User Participation
    participants: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        username: String,
        status: {
          type: String,
          enum: ['Attempted', 'Solved', 'Failed']
        },
        solvedAt: Date,
        attempts: Number
      }
    ],

    // Leaderboard for the day
    dayLeaderboard: [
      {
        rank: Number,
        userId: mongoose.Schema.Types.ObjectId,
        username: String,
        solvedAt: Date,
        runtime: Number,
        memory: Number,
        language: String
      }
    ],

    isActive: {
      type: Boolean,
      default: true
    },

    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

DailyCodingChallengeSchema.index({ date: -1 });
DailyCodingChallengeSchema.index({ date: 1, isActive: 1 });

module.exports = mongoose.model('DailyCodingChallenge', DailyCodingChallengeSchema);
