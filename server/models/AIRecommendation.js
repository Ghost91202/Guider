const mongoose = require('mongoose');

const AIRecommendationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    recommendationType: { type: String, enum: ['learning-path', 'coding-problem', 'interview-question', 'job', 'course', 'roadmap'], required: true },

    // Item being recommended
    itemId: mongoose.Schema.Types.ObjectId,
    itemTitle: String,
    itemCategory: String,

    // Recommendation context
    reason: String,
    reasonDetails: String,
    relevanceScore: { type: Number, default: 0, min: 0, max: 100 },

    // Skill alignment
    addressesSkill: String,
    skillImportance: { type: String, enum: ['critical', 'important', 'nice-to-have'] },

    // Target goals
    targetJobRole: String,
    targetCompanies: [String],

    // Engagement
    isViewed: { type: Boolean, default: false },
    isAccepted: { type: Boolean, default: false },
    isRejected: { type: Boolean, default: false },
    isStarted: { type: Boolean, default: false },
    isCompleted: { type: Boolean, default: false },

    viewedAt: Date,
    completedAt: Date,
    completionPercentage: { type: Number, default: 0 },

    // Feedback
    userRating: { type: Number, min: 1, max: 5 },
    userFeedback: String,

    // Metadata
    recommendationEngine: String,
    confidence: Number,
    expiresAt: Date
  },
  { timestamps: true }
);

AIRecommendationSchema.index({ userId: 1, createdAt: -1 });
AIRecommendationSchema.index({ userId: 1, recommendationType: 1 });
AIRecommendationSchema.index({ userId: 1, isCompleted: 1 });

module.exports = mongoose.models.AIRecommendation || mongoose.model('AIRecommendation', AIRecommendationSchema);
