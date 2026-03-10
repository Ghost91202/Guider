const mongoose = require('mongoose');

const usageTrackingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  usageType: {
    type: String,
    enum: ['job_applications', 'job_postings', 'profile_views', 'messages'],
    required: true
  },
  count: { type: Number, default: 0 },
  month: { type: Number, required: true }, // 1-12
  year: { type: Number, required: true },
  resetDate: { type: Date, required: true }, // date when monthly usage resets
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Compound unique index for user + usage type + month + year
usageTrackingSchema.index({ userId: 1, usageType: 1, month: 1, year: 1 }, { unique: true });
usageTrackingSchema.index({ userId: 1, resetDate: 1 });

module.exports = mongoose.model('UsageTracking', usageTrackingSchema);
