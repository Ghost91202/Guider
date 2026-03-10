const mongoose = require('mongoose');

const resumeAnalysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resumeUrl: String,
  fileName: String,
  overallScore: { type: Number, min: 0, max: 100 }, // 0-100 score
  scores: {
    format: { type: Number, min: 0, max: 100 },
    content: { type: Number, min: 0, max: 100 },
    keywords: { type: Number, min: 0, max: 100 },
    skills: { type: Number, min: 0, max: 100 }
  },
  detectedSkills: [{
    skill: String,
    confidence: Number, // 0-100
    category: String // 'technical', 'soft', 'tool'
  }],
  missingKeywords: [{
    keyword: String,
    industry: String,
    importance: String // 'critical', 'high', 'medium', 'low'
  }],
  suggestions: [{
    category: String, // 'formatting', 'content', 'keywords', 'structure'
    suggestion: String,
    priority: String // 'high', 'medium', 'low'
  }],
  insights: {
    totalExperienceDetected: String,
    educationLevels: [String],
    toolsAndTechnologies: [String],
    certifications: [String]
  },
  analyzedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

resumeAnalysisSchema.index({ userId: 1, analyzedAt: -1 });

module.exports = mongoose.model('ResumeAnalysis', resumeAnalysisSchema);
