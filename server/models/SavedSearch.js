const mongoose = require('mongoose');

const savedSearchSchema = new mongoose.Schema({
  recruiterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  filters: {
    keyword: String,
    skills: [String],
    mandatorySkills: [String],
    optionalSkills: [String],
    experienceMin: Number,
    experienceMax: Number,
    salaryMin: Number,
    salaryMax: Number,
    workMode: String,
    noticePeriod: String,
    activelyLooking: Boolean,
    sortBy: {
      type: String,
      enum: ['relevance', 'experience', 'salary', 'recent'],
      default: 'relevance'
    }
  },
  totalMatches: {
    type: Number,
    default: 0
  },
  lastExecutedAt: Date,
  notifyOnNewMatches: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

savedSearchSchema.index({ recruiterId: 1, createdAt: -1 });
savedSearchSchema.index({ recruiterId: 1, notifyOnNewMatches: 1 });

module.exports = mongoose.model('SavedSearch', savedSearchSchema);
