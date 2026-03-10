const mongoose = require('mongoose');

const candidatePreferenceSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },

  // Availability
  immediateJoiner: { type: Boolean, default: false },
  noticePeriod: {
    type: String,
    enum: ['0-15 days', '15-30 days', '1-2 months', '2-3 months', '3+ months'],
    default: '0-15 days'
  },

  // Compensation
  expectedSalaryMin: Number,
  expectedSalaryMax: Number,
  currency: { type: String, default: 'USD' },
  salaryNegotiable: { type: Boolean, default: true },

  // Location
  preferredLocations: [String],
  workModePreference: [String], // Remote, Hybrid, Onsite
  willingToRelocate: { type: Boolean, default: false },

  // Job Preferences
  preferredJobTypes: [String], // Full-time, Part-time, Contract, Freelance
  preferredIndustries: [String],
  preferredCompanySize: [String], // Startup, SME, Enterprise

  // Profile Visibility
  profileVisibility: {
    type: String,
    enum: ['public', 'recruiters_only', 'private'],
    default: 'recruiters_only'
  },
  hideCurrentEmployer: { type: Boolean, default: false },
  showContactDetails: { type: Boolean, default: true },
  allowProfileDownload: { type: Boolean, default: true },

  // Notifications
  jobAlerts: { type: Boolean, default: true },
  recruiterMessages: { type: Boolean, default: true },
  applicationUpdates: { type: Boolean, default: true },

  // Last Updated
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CandidatePreference', candidatePreferenceSchema);
