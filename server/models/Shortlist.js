const mongoose = require('mongoose');

const shortlistSchema = new mongoose.Schema({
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
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job'
  },
  tags: [
    {
      type: String,
      enum: ['Frontend', 'Backend', 'Full-Stack', 'Strong Fundamentals', 'Senior Level', 'Junior', 'Mid-Level', 'Excellent Communication', 'Leadership', 'Team Player'],
      default: []
    }
  ],
  status: {
    type: String,
    enum: ['shortlisted', 'screening', 'technical_interview', 'hr_interview', 'offer', 'hired', 'rejected'],
    default: 'shortlisted'
  },
  notes: [
    {
      note: String,
      createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  pipelineStage: {
    type: String,
    enum: ['shortlisted', 'screening', 'technical_interview', 'hr_interview', 'offer', 'hired', 'rejected'],
    default: 'shortlisted'
  },
  pipelinePosition: {
    type: Number,
    default: 0
  },
  interviewScheduled: {
    date: Date,
    type: String, // 'phone', 'video', 'in-person'
    notes: String
  },
  offerDetails: {
    salary: Number,
    startDate: Date,
    terms: String
  },
  rejectionReason: String,
  hiredDate: Date,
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

// Indexes for performance
shortlistSchema.index({ recruiterId: 1, candidateId: 1 });
shortlistSchema.index({ recruiterId: 1, status: 1 });
shortlistSchema.index({ recruiterId: 1, pipelineStage: 1 });
shortlistSchema.index({ recruiterId: 1, jobId: 1 });
shortlistSchema.index({ recruiterId: 1, createdAt: -1 });

module.exports = mongoose.model('Shortlist', shortlistSchema);
