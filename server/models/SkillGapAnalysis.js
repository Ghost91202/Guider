const mongoose = require('mongoose');

const SkillGapAnalysisSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'AggregatedJob' },
    targetRole: String,

    // Candidate skills
    candidateSkills: [
      {
        skill: String,
        proficiency: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'expert'] },
        yearsOfExperience: Number,
        lastUsed: Date
      }
    ],

    // Required skills
    requiredSkills: [
      {
        skill: String,
        importance: { type: String, enum: ['critical', 'important', 'nice-to-have'] },
        level: { type: String, enum: ['beginner', 'intermediate', 'advanced'] }
      }
    ],

    // Gap analysis
    missingSkills: [
      {
        skill: String,
        importance: String,
        requiredLevel: String,
        priority: { type: Number, default: 1 },
        estimatedLearningTime: Number, // in hours
        recommendedResources: [
          {
            title: String,
            type: String,
            url: String,
            duration: Number
          }
        ]
      }
    ],

    // Surplus skills
    surplusSkills: [String],

    // Analysis results
    readinessScore: Number, // 0-100
    readinessLevel: { type: String, enum: ['not-ready', 'partially-ready', 'ready', 'over-qualified'] },
    estimatedPreparationWeeks: Number,
    gapPercentage: Number,

    // Recommendations
    recommendations: [String],
    suggestedRoadmap: mongoose.Schema.Types.ObjectId,
    suggestedCourses: [
      {
        courseId: mongoose.Schema.Types.ObjectId,
        title: String,
        reason: String
      }
    ],

    // Analysis metadata
    analysisType: { type: String, enum: ['job-specific', 'role-based'] },
    analyzedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

SkillGapAnalysisSchema.index({ userId: 1, createdAt: -1 });
SkillGapAnalysisSchema.index({ userId: 1, jobId: 1 });
SkillGapAnalysisSchema.index({ readinessScore: 1 });

module.exports = mongoose.model('SkillGapAnalysis', SkillGapAnalysisSchema);
