const mongoose = require('mongoose');

const JobAggregationLogSchema = new mongoose.Schema(
  {
    source: {
      type: String,
      enum: ['ai-powered', 'ncs', 'upsc', 'ssc', 'state-psc', 'employment-news', 'greenhouse', 'lever', 'workday', 'jooble', 'remotive', 'adzuna', 'company-career'],
      required: true,
      index: true
    },

    // Execution details
    executionId: String,
    startTime: { type: Date, default: Date.now },
    endTime: Date,
    durationMs: Number,

    // Fetch statistics
    fetchedCount: { type: Number, default: 0 },
    processedCount: { type: Number, default: 0 },
    savedCount: { type: Number, default: 0 },
    duplicateCount: { type: Number, default: 0 },
    errorCount: { type: Number, default: 0 },

    // Status
    status: { type: String, enum: ['pending', 'running', 'success', 'partial', 'failed'], default: 'pending' },
    errorMessage: String,

    // Errors encountered
    errors: [
      {
        timestamp: Date,
        error: String,
        jobIndex: Number
      }
    ],

    // Processed jobs
    jobsProcessed: [
      {
        sourceJobId: String,
        title: String,
        company: String,
        status: { type: String, enum: ['saved', 'duplicate', 'error'] },
        errorReason: String
      }
    ]
  },
  { timestamps: true }
);

JobAggregationLogSchema.index({ source: 1, createdAt: -1 });
JobAggregationLogSchema.index({ status: 1 });
JobAggregationLogSchema.index({ startTime: -1 });

module.exports = mongoose.model('JobAggregationLog', JobAggregationLogSchema);
