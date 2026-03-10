const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  jobSeekerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // Application Status
  status: {
    type: String,
    enum: ['applied', 'reviewed', 'shortlisted', 'interview', 'offer', 'rejected', 'withdrawn'],
    default: 'applied'
  },

  // Application Details
  appliedAt: { type: Date, default: Date.now },
  coverLetter: String,
  resumeUsed: String, // URL

  // Communication & Tracking
  inviteSent: { type: Boolean, default: false },
  inviteSentAt: Date,
  inviteMessage: String,

  // Interview Details
  interviewScheduled: { type: Boolean, default: false },
  interviewDate: Date,
  interviewType: { type: String, enum: ['phone', 'video', 'in-person', 'panel'], default: 'phone' },
  interviewNotes: String,
  interviewCancelledByCandidate: { type: Boolean, default: false },
  interviewCancellationReason: String,

  // Offer Details
  offerExtended: { type: Boolean, default: false },
  offerDate: Date,
  salary: Number,
  offerDetails: String,

  // Ratings & Reviews
  recruiterRating: { type: Number, min: 0, max: 5 }, // Recruiter rates candidate
  recruiterComments: [
    {
      author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      text: String,
      rating: { type: Number, min: 0, max: 5 },
      createdAt: { type: Date, default: Date.now }
    }
  ],

  candidateRating: { type: Number, min: 0, max: 5 }, // Candidate rates job/company
  candidateComments: String,

  // Activity Log
  lastUpdated: { type: Date, default: Date.now },
  statusUpdatedAt: Date,
  activities: [
    {
      action: String, // 'applied', 'invite_sent', 'interview_scheduled', etc.
      timestamp: { type: Date, default: Date.now },
      details: String
    }
  ],

  // Interview Scheduling (ATS)
  interviews: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      date: Date,
      time: String, // HH:MM format
      type: { type: String, enum: ['phone', 'video', 'in-person', 'panel'] },
      interviewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
      meetingLink: String,
      status: { type: String, enum: ['scheduled', 'completed', 'cancelled', 'no-show'], default: 'scheduled' },
      notes: String,
      feedback: String,
      rating: { type: Number, min: 0, max: 5 },
      createdAt: { type: Date, default: Date.now }
    }
  ],

  // Pipeline Stages (ATS)
  pipelineStage: {
    type: String,
    enum: ['applied', 'screening', 'shortlisted', 'interview', 'offer', 'hired', 'rejected'],
    default: 'applied'
  },
  stageUpdatedAt: { type: Date, default: Date.now },

  // Notes & Tags
  notes: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
  tags: [String],

  // Notifications
  notificationsSent: [
    {
      type: { type: String }, // 'application_received', 'interview_scheduled', 'offer_extended'
      sentAt: { type: Date, default: Date.now }
    }
  ],

  // Quality Metrics
  qualityScore: { type: Number, min: 0, max: 100, default: 0 }, // Calculated based on match score
  matchPercentage: { type: Number, min: 0, max: 100, default: 0 }
}, { timestamps: true });

// Indexes for performance
applicationSchema.index({ jobSeekerId: 1, createdAt: -1 });
applicationSchema.index({ recruiterId: 1, createdAt: -1 });
applicationSchema.index({ jobId: 1 });
applicationSchema.index({ status: 1 });
applicationSchema.index({ recruiterId: 1, jobId: 1, status: 1 });
applicationSchema.index({ recruiterId: 1, pipelineStage: 1 });
applicationSchema.index({ recruiterId: 1, createdAt: -1, pipelineStage: 1 });

module.exports = mongoose.model('Application', applicationSchema);
