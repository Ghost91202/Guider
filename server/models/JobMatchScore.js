const mongoose = require('mongoose');

const jobMatchScoreSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
      index: true,
    },
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    overallScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    skillsMatch: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    experienceMatch: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    locationMatch: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    salaryMatch: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    jobTypeMatch: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Detailed breakdown
    matchedSkills: [String],
    missingSkills: [String],
    experienceLevel: String,
    salaryRange: {
      min: Number,
      max: Number,
    },
    candidateExpectedSalary: Number,

    // Match details
    isAutoApplied: {
      type: Boolean,
      default: false,
    },
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
    },

    // Weights used in calculation
    weights: {
      skillsWeight: { type: Number, default: 0.4 },
      experienceWeight: { type: Number, default: 0.2 },
      locationWeight: { type: Number, default: 0.15 },
      salaryWeight: { type: Number, default: 0.15 },
      jobTypeWeight: { type: Number, default: 0.1 },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Index for efficient queries
jobMatchScoreSchema.index({ candidateId: 1, createdAt: -1 });
jobMatchScoreSchema.index({ jobId: 1 });
jobMatchScoreSchema.index({ overallScore: -1 });

module.exports = mongoose.model('JobMatchScore', jobMatchScoreSchema);
