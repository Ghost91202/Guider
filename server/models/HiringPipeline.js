const mongoose = require('mongoose');

const hiringPipelineSchema = new mongoose.Schema({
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
    ref: 'Job',
    required: true
  },
  stages: [
    {
      stage: {
        type: String,
        enum: ['shortlisted', 'screening', 'technical_interview', 'hr_interview', 'offer', 'hired', 'rejected'],
        required: true
      },
      enteredAt: {
        type: Date,
        default: Date.now
      },
      exitedAt: Date,
      notes: String,
      rating: {
        type: Number,
        min: 1,
        max: 5
      }
    }
  ],
  currentStage: {
    type: String,
    enum: ['shortlisted', 'screening', 'technical_interview', 'hr_interview', 'offer', 'hired', 'rejected'],
    default: 'shortlisted'
  },
  position: {
    type: Number,
    default: 0
  },
  lastActivityAt: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

hiringPipelineSchema.index({ recruiterId: 1, jobId: 1, currentStage: 1 });
hiringPipelineSchema.index({ recruiterId: 1, currentStage: 1, lastActivityAt: -1 });
hiringPipelineSchema.index({ candidateId: 1, jobId: 1 });

module.exports = mongoose.model('HiringPipeline', hiringPipelineSchema);
