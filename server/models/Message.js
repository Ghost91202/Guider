const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  subject: String, // optional subject line
  isRead: { type: Boolean, default: false },
  readAt: Date,
  conversationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation' },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' }, // if message is about specific job
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application' }, // if about application
  attachments: [{
    url: String,
    fileName: String,
    fileType: String
  }],
  isDeleted: { type: Boolean, default: false },
  deletedAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

messageSchema.index({ senderId: 1, createdAt: -1 });
messageSchema.index({ recipientId: 1, createdAt: -1 });
messageSchema.index({ conversationId: 1, createdAt: -1 });
messageSchema.index({ recipientId: 1, isRead: 1 });

module.exports = mongoose.model('Message', messageSchema);
