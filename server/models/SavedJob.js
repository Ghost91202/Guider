const mongoose = require('mongoose');

const savedJobSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  savedAt: { type: Date, default: Date.now },
  notes: String,
  reminderSet: { type: Boolean, default: false },
  reminderDate: Date,
  tags: [String] // custom tags for organization
});

savedJobSchema.index({ candidateId: 1, savedAt: -1 });
savedJobSchema.unique = [['candidateId', 'jobId']];

module.exports = mongoose.model('SavedJob', savedJobSchema);
