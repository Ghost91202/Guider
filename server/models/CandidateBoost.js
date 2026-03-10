const mongoose = require('mongoose');

const candidateBoostSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  boostType: {
    type: String,
    enum: ['profile_highlight', 'featured_candidate', 'top_search_result'],
    required: true
  },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date, required: true },
  duration: { type: Number, required: true }, // in days
  isActive: { type: Boolean, default: true },
  views: { type: Number, default: 0 }, // number of profile views during boost
  impressions: { type: Number, default: 0 }, // number of times featured in search
  applications: { type: Number, default: 0 }, // applications received during boost
  cost: { type: Number }, // cost in cents
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  badge: {
    text: { type: String, default: 'Featured Candidate' },
    color: { type: String, default: '#FFD700' },
    icon: String
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

candidateBoostSchema.index({ candidateId: 1, endDate: 1 });
candidateBoostSchema.index({ isActive: 1, endDate: 1 });

module.exports = mongoose.model('CandidateBoost', candidateBoostSchema);
