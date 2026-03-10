const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: [
        'auto-applied',
        'interview-invite',
        'application-status',
        'job-match',
        'profile-update',
        'learning-complete',
        'system'
      ],
      default: 'system',
      index: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    description: String,

    // Related entities
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
    },
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Application',
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
    },

    // Data payload
    data: mongoose.Schema.Types.Mixed,

    // Notification status
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    readAt: Date,

    // Delivery status
    emailSent: {
      type: Boolean,
      default: false,
    },
    pushSent: {
      type: Boolean,
      default: false,
    },
    smsSent: {
      type: Boolean,
      default: false,
    },

    // Action URL
    actionUrl: String,

    // Preferences
    isUrgent: {
      type: Boolean,
      default: false,
    },
    shouldDelete: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Index for efficient queries
notificationSchema.index({ userId: 1, createdAt: -1 });
notificationSchema.index({ userId: 1, isRead: 1 });

module.exports = mongoose.model('Notification', notificationSchema);
