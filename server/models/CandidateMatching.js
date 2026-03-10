const mongoose = require('mongoose');

const candidateMatchingSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  matchScore: { type: Number, min: 0, max: 100 }, // overall match percentage
  skillMatch: { type: Number, min: 0, max: 100 },
  experienceMatch: { type: Number, min: 0, max: 100 },
  locationMatch: { type: Number, min: 0, max: 100 },
  salaryMatch: { type: Number, min: 0, max: 100 },
  matchingSkills: [String],
  missingSkills: [String],
  candidateName: String,
  candidateTitle: String,
  candidateExperience: Number,
  candidateLocation: String,
  candidateSalaryExpectation: Number,
  matchedAt: { type: Date, default: Date.now },
  invited: { type: Boolean, default: false },
  invitedAt: Date,
  applied: { type: Boolean, default: false },
  notes: String,
  rank: Number, // ranking among candidates for this job
  algorithmVersion: String
});

candidateMatchingSchema.index({ jobId: 1, matchScore: -1 });
candidateMatchingSchema.index({ jobId: 1, rank: 1 });
candidateMatchingSchema.index({ candidateId: 1, jobId: 1 }, { unique: true });

module.exports = mongoose.model('CandidateMatching', candidateMatchingSchema);
