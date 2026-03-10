const mongoose = require('mongoose');

const candidateNotificationSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: {
    type: String,
    enum: [
      'job_recommendation',
      'application_status',
      'interview_scheduled',
      'recruiter_message',
      'profile_view',
      'job_alert_match',
      'offer_received',
      'resume_uploaded',
      'skill_endorsed'
    ]
  },
  title: { type: String, required: true },
  message: { type: String, required: true },
  relatedJobId: mongoose.Schema.Types.ObjectId,
  relatedApplicationId: mongoose.Schema.Types.ObjectId,
  relatedRecruiterId: mongoose.Schema.Types.ObjectId,
  isRead: { type: Boolean, default: false },
  actionUrl: String,
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  createdAt: { type: Date, default: Date.now },
  expiresAt: Date
});

candidateNotificationSchema.index({ candidateId: 1, createdAt: -1 });
candidateNotificationSchema.index({ candidateId: 1, isRead: 1 });
candidateNotificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index

module.exports = mongoose.model('CandidateNotification', candidateNotificationSchema);
