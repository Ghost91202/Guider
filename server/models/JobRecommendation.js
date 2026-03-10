const mongoose = require('mongoose');

const jobRecommendationSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  matchScore: { type: Number, min: 0, max: 100 }, // overall match percentage
  skillMatch: { type: Number, min: 0, max: 100 },
  experienceMatch: { type: Number, min: 0, max: 100 },
  locationMatch: { type: Number, min: 0, max: 100 },
  salaryMatch: { type: Number, min: 0, max: 100 },
  matchingSkills: [String],
  missingSkills: [String],
  matchingExperience: [String],
  rank: Number, // ranking among all recommendations
  reason: String, // explanation of why this job was recommended
  recommendedAt: { type: Date, default: Date.now },
  isViewed: { type: Boolean, default: false },
  isApplied: { type: Boolean, default: false },
  isSaved: { type: Boolean, default: false },
  algorithmVersion: String, // version of recommendation algorithm
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
  }
});

jobRecommendationSchema.index({ candidateId: 1, matchScore: -1 });
jobRecommendationSchema.index({ candidateId: 1, recommendedAt: -1 });
jobRecommendationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('JobRecommendation', jobRecommendationSchema);
