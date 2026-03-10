const mongoose = require('mongoose');

const SkillGapSchema = new mongoose.Schema(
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
        'DevOps Engineer'
      ],
      required: true
    },
    userSkills: [
      {
        skill: String,
        proficiency: {
          type: Number,
          min: 0,
          max: 100
        },
        yearsOfExperience: Number,
        verified: Boolean
      }
    ],
    requiredSkills: [
      {
        skill: String,
        requiredProficiency: {
          type: Number,
          min: 0,
          max: 100
        },
        importance: {
          type: String,
          enum: ['Critical', 'High', 'Medium', 'Low']
        }
      }
    ],
    missingSkills: [
      {
        skill: String,
        recommendedProficiency: {
          type: Number,
          min: 0,
          max: 100
        },
        importance: {
          type: String,
          enum: ['Critical', 'High', 'Medium', 'Low']
        },
        resources: [
          {
            title: String,
            type: String,
            url: String
          }
        ],
        estimatedHoursToLearn: Number,
        priority: Number
      }
    ],
    skillMatchPercentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    readinessScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    recommendations: [String],
    lastAnalyzedAt: Date,
    nextAnalysisDate: Date
  },
  { timestamps: true }
);

module.exports = mongoose.model('SkillGap', SkillGapSchema);
