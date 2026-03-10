const mongoose = require('mongoose');

const jobAlertSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },

  // Filter Criteria
  keywords: [String],
  skillsRequired: [String],
  locations: [String],
  salaryMin: Number,
  salaryMax: Number,
  jobTypes: [String], // Full-time, Part-time, Contract
  workMode: [String], // Remote, Hybrid, Onsite
  industries: [String],
  companies: [String],
  experienceLevel: [String], // Entry-level, Mid-level, Senior, Manager

  // Notification Settings
  notificationType: { type: String, enum: ['email', 'dashboard', 'both'], default: 'both' },
  frequency: { type: String, enum: ['instant', 'daily', 'weekly'], default: 'daily' },

  // Status
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  lastNotificationSent: Date,

  // Tracking
  matchedJobs: { type: Number, default: 0 }
});

jobAlertSchema.index({ candidateId: 1, isActive: 1 });
jobAlertSchema.index({ createdAt: -1 });

module.exports = mongoose.model('JobAlert', jobAlertSchema);
