const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  activityType: {
    type: String,
    enum: [
      'profile_updated',
      'resume_uploaded',
      'job_applied',
      'job_saved',
      'job_unsaved',
      'profile_viewed',
      'recruiter_message',
      'interview_scheduled',
      'interview_cancelled',
      'offer_received',
      'skill_added',
      'certification_added',
      'experience_added',
      'profile_section_completed'
    ]
  },
  description: String,
  relatedEntity: {
    type: String, // 'job', 'recruiter', 'application', etc.
    enum: ['job', 'recruiter', 'application', 'profile', 'skill', 'resume', 'interview', 'certification']
  },
  relatedEntityId: mongoose.Schema.Types.ObjectId,
  metadata: {
    jobTitle: String,
    companyName: String,
    recruiterName: String,
    sectionName: String // for profile sections
  },
  createdAt: { type: Date, default: Date.now }
});

activityLogSchema.index({ userId: 1, createdAt: -1 });
activityLogSchema.index({ activityType: 1, createdAt: -1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
