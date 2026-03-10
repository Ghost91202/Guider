const mongoose = require('mongoose');

const CodingLeaderboardSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true
    },
    username: String,
    avatar: String,

    // Global Leaderboard
    globalRank: {
      type: Number,
      index: true
    },
    totalScore: {
      type: Number,
      default: 0,
      index: true
    },
    problemsSolved: {
      type: Number,
      default: 0
    },

    // By Difficulty
    easyAtRank: Number,
    mediumAtRank: Number,
    hardAtRank: Number,

    // Speed Leaderboard (Fastest Solutions)
    fastestSolutionRank: Number,
    averageRuntime: Number,

    // Memory Leaderboard
    memoryOptimizedRank: Number,
    averageMemory: Number,

    // Recent Performance
    lastWeekScore: {
      type: Number,
      default: 0
    },
    lastMonthScore: {
      type: Number,
      default: 0
    },

    // Contest Performance
    contestWins: {
      type: Number,
      default: 0
    },
    contestParticipations: {
      type: Number,
      default: 0
    },

    // Streak
    currentStreak: {
      type: Number,
      default: 0
    },
    longestStreak: {
      type: Number,
      default: 0
    },

    // Badges & Achievements
    achievements: [
      {
        badge: String,
        unlockedAt: Date,
        description: String
      }
    ],

    // Statistics
    totalSubmissions: {
      type: Number,
      default: 0
    },
    acceptanceRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    // Activity Status
    isActive: {
      type: Boolean,
      default: true
    },
    lastSolvedAt: Date,
    joinedDate: Date,

    createdAt: {
      type: Date,
      default: Date.now,
      index: true
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Indexes for sorting
CodingLeaderboardSchema.index({ totalScore: -1, globalRank: 1 });
CodingLeaderboardSchema.index({ lastWeekScore: -1 });
CodingLeaderboardSchema.index({ lastMonthScore: -1 });
CodingLeaderboardSchema.index({ averageRuntime: 1 });
CodingLeaderboardSchema.index({ averageMemory: 1 });
CodingLeaderboardSchema.index({ currentStreak: -1 });

module.exports = mongoose.model('CodingLeaderboard', CodingLeaderboardSchema);
