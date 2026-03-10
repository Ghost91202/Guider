const mongoose = require('mongoose');

const InterviewPracticeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    targetRole: {
      type: String,
      enum: [
        'Frontend Developer',
        'Backend Developer',
        'Full Stack Developer',
        'Data Scientist',
        'DevOps Engineer',
        'Product Manager',
        'UX Designer',
        'QA Engineer',
        'Mobile Developer'
      ],
      default: 'Backend Developer'
    },
    experienceLevel: {
      type: String,
      enum: ['Entry Level', 'Mid Level', 'Senior', 'Lead'],
      default: 'Entry Level'
    },
    // Track overall progress
    practiceScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    totalPracticeHours: {
      type: Number,
      default: 0
    },
    questionsAttempted: {
      type: Number,
      default: 0
    },
    codingAccuracy: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    mockInterviewScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    interviewReadinessScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    // Streak tracking
    currentStreak: {
      type: Number,
      default: 0
    },
    bestStreak: {
      type: Number,
      default: 0
    },
    lastPracticeDate: {
      type: Date,
      default: null
    },
    // Daily challenges
    dailyChallengesCompleted: {
      type: Number,
      default: 0
    },
    // Leaderboard
    leaderboardRank: {
      type: Number,
      default: 0
    },
    totalPoints: {
      type: Number,
      default: 0
    },
    // Learning path progress
    completedLearningModules: [String],
    currentLearningModule: String,
    learningPathProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('InterviewPractice', InterviewPracticeSchema);
