const mongoose = require('mongoose');

const CareerRoadmapSchema = new mongoose.Schema(
  {
    roadmapId: { type: String, required: true, unique: true, index: true },
    jobRole: { type: String, required: true, index: true },
    description: String,
    targetCompanies: [String],
    jobType: { type: String, enum: ['government', 'private', 'startup'], default: 'private' },

    // Experience levels support
    experienceLevels: {
      beginner: {
        title: String,
        description: String,
        duration: Number, // in weeks
        stages: [mongoose.Schema.Types.ObjectId],
        focusAreas: [String],
        prevalentSkills: [String]
      },
      intermediate: {
        title: String,
        description: String,
        duration: Number,
        stages: [mongoose.Schema.Types.ObjectId],
        focusAreas: [String],
        prevalentSkills: [String]
      },
      advanced: {
        title: String,
        description: String,
        duration: Number,
        stages: [mongoose.Schema.Types.ObjectId],
        focusAreas: [String],
        prevalentSkills: [String]
      },
      expert: {
        title: String,
        description: String,
        duration: Number,
        stages: [mongoose.Schema.Types.ObjectId],
        focusAreas: [String],
        prevalentSkills: [String]
      }
    },

    // Topic-wise organization
    topics: [{
      topicId: String,
      topicName: String,
      description: String,
      skills: [String],
      estimatedDays: Number,
      resources: [{
        title: String,
        type: { type: String, enum: ['video', 'article', 'documentation', 'course', 'book', 'practice', 'project'] },
        url: String,
        provider: String,
        duration: Number, // in hours/minutes
        difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
        relevanceScore: Number
      }],
      practiceProblems: [{
        title: String,
        platform: String,
        difficulty: String,
        topicsCovered: [String]
      }],
      interviewQuestions: [{
        question: String,
        answer: String,
        difficulty: String,
        frequency: { type: String, enum: ['common', 'medium', 'rare'] }
      }]
    }],

    // Skills and requirements
    skillsRequired: [String],
    technologiesRequired: [String],
    certificationsRequired: [String],

    // Enhanced learning stages with timeline support
    stages: [
      {
        stageNumber: Number,
        stageName: String,
        description: String,
        duration: Number, // in weeks
        startDate: Date,
        endDate: Date,
        skills: [String],
        learningResources: [
          {
            type: String,
            title: String,
            url: String,
            provider: String,
            estimatedHours: Number,
            difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'] }
          }
        ],
        projects: [
          {
            projectId: mongoose.Schema.Types.ObjectId,
            title: String,
            description: String,
            difficulty: String,
            technologies: [String],
            estimatedHours: Number,
            repositoryUrl: String
          }
        ],
        codingProblems: [
          {
            problemId: mongoose.Schema.Types.ObjectId,
            difficulty: String,
            topic: String,
            platform: String
          }
        ],
        certifications: [
          {
            name: String,
            provider: String,
            url: String,
            cost: Number
          }
        ]
      }
    ],

    // Interview preparation
    interviewPrep: {
      technicalTopics: [String],
      behavioralTopics: [String],
      recommendedQuestions: [
        {
          questionId: mongoose.Schema.Types.ObjectId,
          category: String,
          difficulty: String
        }
      ]
    },

    // Timeline customization
    timelineOptions: {
      totalDuration: { type: Number, default: 12 }, // in months
      customTimeline: {
        type: Map,
        of: {
          startDate: Date,
          endDate: Date,
          duration: Number // in weeks
        }
      }
    },

    // Visualization modes support
    visualizationModes: {
      timeline: { type: Boolean, default: true },
      mindMap: { type: Boolean, default: true },
      canvas: { type: Boolean, default: true },
      checklist: { type: Boolean, default: true }
    },

    // AI assistance metadata
    aiGenerated: { type: Boolean, default: false },
    aiSuggestions: {
      missingSkills: [String],
      recommendedProjects: [{
        title: String,
        description: String,
        technologies: [String]
      }],
      learningResources: [{
        title: String,
        type: String,
        url: String
      }]
    },

    // Progress tracking
    progressTracking: {
      totalStages: Number,
      completedStages: { type: Number, default: 0 },
      currentStage: { type: Number, default: 1 },
      completionPercentage: { type: Number, default: 0 },
      lastUpdated: Date
    },

    // Export options
    exportFormats: {
      pdf: { type: Boolean, default: true },
      png: { type: Boolean, default: true },
      markdown: { type: Boolean, default: true },
      json: { type: Boolean, default: true },
      csv: { type: Boolean, default: true }
    },

    // User customization (for custom roadmaps)
    isCustom: { type: Boolean, default: false },
    createdBy: mongoose.Schema.Types.ObjectId,
    customizations: {
      addedSkills: [String],
      addedTechnologies: [String],
      addedProjects: [{
        title: String,
        description: String,
        technologies: [String]
      }],
      addedCertifications: [{
        name: String,
        provider: String
      }],
      reorderedSteps: [Number], // stage order
      customTimeline: Boolean
    },

    // Timeline estimate
    estimatedDuration: Number, // in weeks
    recommendedPace: String,

    // Experience-wise customization support
    experienceWiseResources: {
      beginner: [{
        title: String,
        type: String,
        url: String,
        description: String
      }],
      intermediate: [{
        title: String,
        type: String,
        url: String,
        description: String
      }],
      advanced: [{
        title: String,
        type: String,
        url: String,
        description: String
      }],
      expert: [{
        title: String,
        type: String,
        url: String,
        description: String
      }]
    },

    // Status and metadata
    isPublic: { type: Boolean, default: true },
    isTemplate: { type: Boolean, default: false },
    popularity: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    followers: { type: Number, default: 0 },
    tags: [String],
    lastUpdated: Date,

    // Sharing
    shareableLink: String,
    publicId: String
  },
  { timestamps: true }
);

CareerRoadmapSchema.index({ jobRole: 1 });
CareerRoadmapSchema.index({ 'skillsRequired': 1 });
CareerRoadmapSchema.index({ jobType: 1, jobRole: 1 });
CareerRoadmapSchema.index({ isTemplate: 1 });
CareerRoadmapSchema.index({ isPublic: 1 });
CareerRoadmapSchema.index({ createdBy: 1 });
CareerRoadmapSchema.index({ 'topics.topicName': 1 });
CareerRoadmapSchema.index({ 'experienceLevels.beginner': 1, 'experienceLevels.intermediate': 1 });

module.exports = mongoose.model('CareerRoadmap', CareerRoadmapSchema);
