const mongoose = require('mongoose');

const UserRoadmapProgressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'CareerRoadmap', required: true, index: true },

    // Overall progress
    startDate: Date,
    targetCompletionDate: Date,
    completionDate: Date,
    overallProgress: { type: Number, min: 0, max: 100, default: 0 },

    // Node progress
    nodeProgress: [{
      nodeId: { type: mongoose.Schema.Types.ObjectId, ref: 'RoadmapNode' },
      status: { type: String, enum: ['not_started', 'in_progress', 'completed', 'review'], default: 'not_started' },
      progress: { type: Number, min: 0, max: 100, default: 0 },
      startDate: Date,
      completionDate: Date,
      hoursSpent: { type: Number, default: 0 },
      notes: String,
      attachments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Attachment' }]
    }],

    // Project progress
    projectProgress: [{
      nodeId: { type: mongoose.Schema.Types.ObjectId, ref: 'RoadmapNode' },
      projectIndex: Number,
      status: { type: String, enum: ['not_started', 'in_progress', 'completed', 'showcase'], default: 'not_started' },
      repositoryUrl: String,
      liveUrl: String,
      completionDate: Date,
      rating: { type: Number, min: 1, max: 5 }
    }],

    // Learning metrics
    totalHoursSpent: { type: Number, default: 0 },
    sessionsCompleted: { type: Number, default: 0 },
    skillsMastered: [String],
    skillsInProgress: [String],

    // Milestones
    milestonesReached: [{
      milestone: String,
      date: Date,
      description: String
    }],

    // Certifications obtained
    certificationsObtained: [{
      name: String,
      provider: String,
      date: Date,
      certificateUrl: String,
      verificationUrl: String
    }],

    // Timeline customization
    customTimeline: {
      totalDuration: Number, // in months
      startDate: Date,
      plannedEndDate: Date,
      pacePerWeek: String // 'slow', 'moderate', 'fast'
    },

    // Personalization
    learningStyle: { type: String, enum: ['visual', 'auditory', 'reading', 'kinesthetic'] },
    strengths: [String],
    areasToImprove: [String],

    // Analytics
    learningVelocity: { type: Number, default: 0 }, // nodes per week
    masteryRate: { type: Number, min: 0, max: 100, default: 0 },
    consistency: { type: Number, min: 0, max: 100, default: 0 }, // consistency streak %

    // Goal tracking
    goals: [{
      goal: String,
      targetDate: Date,
      completed: Boolean,
      completionDate: Date
    }],

    // Skill gap analysis
    skillGaps: [{
      skill: String,
      importance: { type: String, enum: ['critical', 'important', 'nice_to_have'] },
      recommendedResources: [String]
    }],

    // Collaboration
    collaborators: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    isShared: { type: Boolean, default: false },
    shareableLink: String,

    // Status
    status: { type: String, enum: ['active', 'paused', 'completed', 'abandoned'], default: 'active' },
    pausedAt: Date,
    completionStatus: { type: String, enum: ['on_track', 'ahead', 'behind'], default: 'on_track' }
  },
  { timestamps: true }
);

UserRoadmapProgressSchema.index({ userId: 1, roadmapId: 1 });
UserRoadmapProgressSchema.index({ userId: 1 });
UserRoadmapProgressSchema.index({ roadmapId: 1 });
UserRoadmapProgressSchema.index({ userId: 1, status: 1 });

module.exports = mongoose.model('UserRoadmapProgress', UserRoadmapProgressSchema);
