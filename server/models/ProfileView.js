const mongoose = require('mongoose');

const profileViewSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  viewedAt: { type: Date, default: Date.now },
  viewDuration: Number, // in seconds
  recruiterName: String,
  recruiterCompany: String,
  profileSection: String // which section was viewed
});

profileViewSchema.index({ candidateId: 1, viewedAt: -1 });
profileViewSchema.index({ recruiterId: 1, candidateId: 1 });

module.exports = mongoose.model('ProfileView', profileViewSchema);
