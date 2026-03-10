const mongoose = require('mongoose');

// AI-Generated Study Plan Schema
const studyPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  targetRole: {
    type: String,
    required: true,
    index: true
  },
  missingSkills: [String],
  studyTimePerWeek: {
    type: Number,
    required: true, // hours per week
    min: 5,
    max: 168
  },

  // Weekly Breakdown
  weeklyPlan: [{
    weekNumber: Number,
    theme: String,
    topics: [{
      topic: String,
      description: String,
      estimatedHours: Number,
      resources: [String],
      projects: [String],
      keyLearnings: [String]
    }],
    weeklyGoal: String,
    assessments: [String]
  }],

  totalWeeks: Number,
  totalEstimatedHours: Number,
  priority: String, // 'Accelerated', 'Balanced', 'Thorough'

  // Personalization
  learningStyle: {
    type: String,
    enum: ['Visual', 'Kinesthetic', 'Auditory', 'Reading-Writing', 'Mixed'],
    default: 'Mixed'
  },
  preferredPlatforms: [String], // e.g., 'YouTube', 'Udemy', 'Coursera'

  // Metadata
  aiProvider: {
    type: String,
    enum: ['groq', 'ollama', 'together-ai'],
    default: 'groq'
  },
  generatedAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },

  // Progress Tracking
  progress: {
    currentWeek: { type: Number, default: 1 },
    topicsCompleted: { type: Number, default: 0 },
    totalTopics: Number,
    progressPercentage: { type: Number, default: 0 },
    completionDate: Date
  },

  isActive: { type: Boolean, default: true },
  completed: { type: Boolean, default: false }
});

studyPlanSchema.index({ userId: 1, targetRole: 1 });

module.exports = mongoose.models.StudyPlan || mongoose.model('StudyPlan', studyPlanSchema);
