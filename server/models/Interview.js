const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
  // Core References
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application', required: true },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  // Interview Details
  title: String,
  type: {
    type: String,
    enum: ['phone', 'video', 'in-person', 'panel', 'coding', 'technical', 'behavioral'],
    default: 'phone'
  },
  description: String,

  // Scheduling
  scheduledDate: Date,
  scheduledTime: String, // HH:MM format
  duration: { type: Number, default: 60 }, // minutes
  timezone: String,

  // Interview Status
  status: {
    type: String,
    enum: ['scheduled', 'in-progress', 'completed', 'cancelled', 'no-show'],
    default: 'scheduled'
  },

  // Cancellation
  cancellationReason: String,
  cancelledAt: Date,

  // Interviewers
  interviewers: [
    {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      name: String,
      role: String,
      feedback: String,
      rating: { type: Number, min: 0, max: 5 },
      submittedAt: Date
    }
  ],

  // Meeting Details
  meetingLink: String,
  meetingPlatform: { type: String, enum: ['google-meet', 'zoom', 'teams', 'skype', 'in-person'] },
  location: String, // for in-person

  // Candidate Response
  candidateConfirmed: { type: Boolean, default: false },
  candidateConfirmedAt: Date,
  candidateResponse: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },

  // Reschedule Request
  rescheduleRequest: {
    originalDate: Date,
    originalTime: String,
    proposedDate: Date,
    proposedTime: String,
    reason: String,
    requestedAt: Date,
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }
  },

  // Interview Feedback
  overallFeedback: String,
  technicalSkillRating: { type: Number, min: 0, max: 5 },
  communicationRating: { type: Number, min: 0, max: 5 },
  culturalFitRating: { type: Number, min: 0, max: 5 },
  overallRating: { type: Number, min: 0, max: 5 },
  recommendation: {
    type: String,
    enum: ['strong-yes', 'yes', 'maybe', 'no', 'strong-no'],
    default: 'maybe'
  },

  // Notifications
  reminderSentToCandidateAt: Date,
  reminderSentToInterviewersAt: Date,

  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  completedAt: Date
});

// Indexes
interviewSchema.index({ applicationId: 1 });
interviewSchema.index({ jobId: 1 });
interviewSchema.index({ candidateId: 1 });
interviewSchema.index({ recruiterId: 1, scheduledDate: 1 });
interviewSchema.index({ status: 1, scheduledDate: 1 });
interviewSchema.index({ recruiterId: 1, createdAt: -1 });

module.exports = mongoose.model('Interview', interviewSchema);
