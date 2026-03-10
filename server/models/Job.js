const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  // Basic Job Information
  title: { type: String, required: true },
  description: { type: String, required: true },
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // Job Details
  location: String,
  salary: String,
  jobType: { type: String, enum: ['Full-time','Part-time','Contract'], default: 'Full-time' },
  skills: [String],
  experienceRequired: { type: Number, default: 0 },
  yearsExperienceRequired: { type: Number, default: 0 },

  // ATS Status & Management
  status: {
    type: String,
    enum: ['draft', 'active', 'paused', 'closed'],
    default: 'active'
  },

  // Premium Features
  isFeatured: { type: Boolean, default: false },
  featuredUntil: Date,
  featureBadge: {
    text: String,
    color: String,
    icon: String
  },

  // Applicant Tracking
  applicants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

  // Analytics
  views: { type: Number, default: 0 },
  applications: { type: Number, default: 0 },
  shortlisted: { type: Number, default: 0 },
  invitations: { type: Number, default: 0 },
  invitationsSent: { type: Number, default: 0 },
  interviews: { type: Number, default: 0 },
  hired: { type: Number, default: 0 },
  averageTimeToHire: Number,

  // Legacy support
  viewCount: { type: Number, default: 0 },
  applicationCount: { type: Number, default: 0 },
  shortlistedCount: { type: Number, default: 0 },
  interviewCount: { type: Number, default: 0 },
  hiredCount: { type: Number, default: 0 },

  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  closedAt: Date,

  // Job Metadata
  department: String,
  reportingTo: String,
  hiringPriority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' }
});

// Indexes for performance
jobSchema.index({ title: 'text', description: 'text' });
jobSchema.index({ postedBy: 1, status: 1, createdAt: -1 });
jobSchema.index({ company: 1, status: 1 });
jobSchema.index({ location: 1 });
jobSchema.index({ status: 1, createdAt: -1 });
jobSchema.index({ postedBy: 1, updatedAt: -1 });

module.exports = mongoose.model('Job', jobSchema);
