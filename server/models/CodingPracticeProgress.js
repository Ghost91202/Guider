const mongoose = require('mongoose');

const ProblemProgressSchema = new mongoose.Schema({
  problemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CodingProblem',
    required: true
  },
  title: String,
  difficulty: String,
  category: String,
  attempts: {
    type: Number,
    default: 0
  },
  accepted: {
    type: Boolean,
    default: false
  },
  acceptedAt: Date,
  bestTime: Number, // milliseconds
  bestMemory: Number, // MB
  viewCount: {
    type: Number,
    default: 0
  },
  lastAttemptAt: Date
});

const StreakSchema = new mongoose.Schema({
  current: {
    type: Number,
    default: 0
  },
  longest: {
    type: Number,
    default: 0
  },
  lastUpdated: Date
});

const CodingPracticeProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true
    },

    // Overall Statistics
    totalProblems: {
      type: Number,
      default: 0
    },
    problemsSolved: {
      type: Number,
      default: 0
    },
    problemsAttempted: {
      type: Number,
      default: 0
    },
    totalAttempts: {
      type: Number,
      default: 0
    },

    // By Difficulty
    easyProblems: {
      total: { type: Number, default: 0 },
      solved: { type: Number, default: 0 },
      attempted: { type: Number, default: 0 }
    },
    mediumProblems: {
      total: { type: Number, default: 0 },
      solved: { type: Number, default: 0 },
      attempted: { type: Number, default: 0 }
    },
    hardProblems: {
      total: { type: Number, default: 0 },
      solved: { type: Number, default: 0 },
      attempted: { type: Number, default: 0 }
    },

    // By Category
    categoryProgress: [
      {
        category: String,
        total: { type: Number, default: 0 },
        solved: { type: Number, default: 0 },
        attempted: { type: Number, default: 0 }
      }
    ],

    // Problem Details
    problems: [ProblemProgressSchema],

    // Skill Heatmap
    skillHeatmap: [
      {
        skill: String,
        level: {
          type: Number,
          min: 0,
          max: 100
        },
        lastPracticedAt: Date
      }
    ],

    // Streak
    streak: {
      type: StreakSchema,
      default: {}
    },

    // Leaderboard Statistics
    totalPoints: {
      type: Number,
      default: 0
    },
    ranking: Number,

    // Time Tracking
    totalTimeSpent: {
      type: Number,
      default: 0 // in minutes
    },
    averageTimePerProblem: {
      type: Number,
      default: 0 // in minutes
    },

    // Language Proficiency
    languageProficiency: [
      {
        language: String,
        problemsSolved: { type: Number, default: 0 },
        totalSubmissions: { type: Number, default: 0 }
      }
    ],

    // Performance Metrics
    successRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    averageAttempts: {
      type: Number,
      default: 0
    },

    // Badges
    badges: [String],

    // Preferences
    preferredLanguage: {
      type: String,
      default: 'JavaScript'
    },
    preferredDifficulty: String,
    themeDarkMode: {
      type: Boolean,
      default: false
    },

    // Activity
    lastActivityAt: Date,
    joinedAt: {
      type: Date,
      default: Date.now
    },

    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Calculate success rate
CodingPracticeProgressSchema.methods.calculateSuccessRate = function() {
  if (this.totalAttempts === 0) return 0;
  const totalSolved = this.easyProblems.solved + this.mediumProblems.solved + this.hardProblems.solved;
  return Math.round((totalSolved / this.totalAttempts) * 100);
};

// Update category progress
CodingPracticeProgressSchema.methods.updateCategoryProgress = function(category, solved) {
  const catProgress = this.categoryProgress.find(c => c.category === category);
  if (catProgress) {
    catProgress.solved += solved ? 1 : 0;
    catProgress.attempted += 1;
  } else {
    this.categoryProgress.push({
      category,
      total: 1,
      solved: solved ? 1 : 0,
      attempted: 1
    });
  }
};

module.exports = mongoose.model('CodingPracticeProgress', CodingPracticeProgressSchema);
