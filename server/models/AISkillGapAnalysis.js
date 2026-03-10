const mongoose = require('mongoose');

// AI Skill Gap Analysis Schema
const aiskillgapanalysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  jobRoleTarget: {
    type: String,
    required: true,
    index: true
  },
  candidateSkills: [{
    skill: String,
    proficiencyLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert']
    },
    yearsOfExperience: Number,
    lastUsedDate: Date,
    confidence: Number // 0-100
  }],

  // Job Role Requirements
  requiredSkills: [{
    skill: String,
    requiredLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert']
    },
    importance: {
      type: String,
      enum: ['Critical', 'Important', 'Nice-to-have']
    },
    averageExperienceYears: Number
  }],

  // Gap Analysis
  skillGaps: [{
    skill: String,
    candidateLevel: String,
    requiredLevel: String,
    gap: {
      type: String,
      enum: ['None', 'Small', 'Medium', 'Large', 'Critical']
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical']
    },
    estimatedLearningHours: Number,
    resources: [String],
    projectRecommendations: [String]
  }],

  // Summary Analysis
  overallGap: {
    type: Number, // 0-100, where 100 is total mismatch
    min: 0,
    max: 100
  },
  match: {
    type: Number, // 0-100, where 100 is perfect match
    min: 0,
    max: 100,
    default: function() {
      return 100 - this.overallGap;
    }
  },
  readinessScore: {
    type: Number, // 0-100, chance of getting the job
    min: 0,
    max: 100
  },

  // AI Analysis
  summary: String,
  strengths: [String],
  weaknesses: [String],
  recommendations: {
    shortTerm: [String], // 0-3 months
    mediumTerm: [String], // 3-6 months
    longTerm: [String] // 6+ months
  },

  // Learning Path
  learningPath: [{
    order: Number,
    skill: String,
    resources: [{
      title: String,
      type: String, // 'course', 'book', 'project', 'tutorial'
      url: String,
      estimatedHours: Number,
      difficulty: String
    }],
    milestones: [String],
    estimatedCompletion: Date
  }],

  // Metadata
  aiProvider: {
    type: String,
    enum: ['groq', 'ollama', 'together-ai'],
    default: 'groq'
  },
  analyzedAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  updatedAt: Date,

  // Comparison
  previousAnalysis: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AISkillGapAnalysis'
  },

  // Career Implications
  careerPathOptions: [{
    role: String,
    matchScore: Number,
    timeToReady: String,
    skillsToAcquire: [String],
    relatedRoles: [String]
  }]
});

aiskillgapanalysisSchema.index({ userId: 1, analyzedAt: -1 });

module.exports = mongoose.models.AISkillGapAnalysis || mongoose.model('AISkillGapAnalysis', aiskillgapanalysisSchema);
