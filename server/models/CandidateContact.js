const mongoose = require('mongoose');

const candidateContactSchema = new mongoose.Schema({
  recruiterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  candidateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contactMethod: {
    type: String,
    enum: ['email', 'message', 'call', 'whatsapp'],
    required: true
  },
  subject: String,
  message: String,
  template: {
    type: String,
    enum: ['initial_outreach', 'invite_to_interview', 'offer_extension', 'custom'],
    default: 'custom'
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job'
  },
  sentAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['sent', 'opened', 'replied', 'failed'],
    default: 'sent'
  },
  openedAt: Date,
  repliedAt: Date,
  reply: String
}, {
  timestamps: true
});

candidateContactSchema.index({ recruiterId: 1, candidateId: 1, sentAt: -1 });
candidateContactSchema.index({ recruiterId: 1, status: 1 });

module.exports = mongoose.model('CandidateContact', candidateContactSchema);
