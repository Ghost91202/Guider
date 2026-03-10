const mongoose = require('mongoose');

// AI-Generated Career Roadmap Schema
const airoadmapSchema = new mongoose.Schema({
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
  currentSkillLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    required: true
  },
  preferredTimeline: {
    type: String,
    enum: ['3 months', '6 months', '1 year', '2 years'],
    required: true
  },
  salaryExpectation: Number,
  targetLocation: String,

  // AI Generated Content
  learningStages: [{
    stageNumber: Number,
    stageName: String,
    duration: String,
    focus: String,
    topics: [String],
    skills: [{
      skill: String,
      importance: String, // 'Critical', 'Important', 'Nice-to-have'
      resourceLinks: [String]
    }],
    projects: [{
      projectName: String,
      description: String,
      difficulty: String, // 'Beginner', 'Intermediate', 'Advanced'
      estimatedHours: Number,
      learningOutcomes: [String]
    }],
    milestones: [String],
    estimatedHours: Number
  }],

  requiredTechnologies: [{
    tech: String,
    skillLevel: String,
    priority: String,
    learningResource: String
  }],

  interviewPreparationTopics: [{
    topic: String,
    subtopics: [String],
    difficulty: String
  }],

  estimatedTotalHours: Number,
  completionEstimate: String,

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

  // User Progress
  userProgress: {
    currentStage: Number,
    completedStages: [Number],
    progressPercentage: { type: Number, default: 0 },
    lastUpdatedProgress: Date
  },

  isActive: { type: Boolean, default: true },
  views: { type: Number, default: 0 },
  helpful: { type: Number, default: 0 }
});

// Index for quick lookups
airoadmapSchema.index({ userId: 1, targetRole: 1 });

module.exports = mongoose.models.AIRoadmap || mongoose.model('AIRoadmap', airoadmapSchema);
