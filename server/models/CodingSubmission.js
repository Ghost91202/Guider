const mongoose = require('mongoose');

const TestCaseResultSchema = new mongoose.Schema({
  input: String,
  expectedOutput: String,
  actualOutput: String,
  passed: Boolean,
  runtime: Number,
  memory: Number,
  errorMessage: String
});

const SubmissionAttemptSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true
  },
  language: {
    type: String,
    enum: ['JavaScript', 'Python', 'Java', 'C++', 'Go', 'TypeScript', 'Ruby', 'PHP'],
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'Wrong Answer', 'Runtime Error', 'Time Limit Exceeded', 'Compile Error'],
    default: 'Pending'
  },
  testCaseResults: [TestCaseResultSchema],
  testsPassed: {
    type: Number,
    default: 0
  },
  totalTests: {
    type: Number,
    default: 0
  },
  runtime: {
    type: Number,
    default: 0
  },
  memory: {
    type: Number,
    default: 0
  },
  runtimePercentile: Number,
  memoryPercentile: Number,
  errorMessage: String,
  compileError: String,
  submittedAt: {
    type: Date,
    default: Date.now
  }
});

const CodingSubmissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CodingProblem',
      required: true,
      index: true
    },
    challengeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CodingChallenge'
    },

    // Current submission details
    code: {
      type: String,
      required: true
    },
    language: {
      type: String,
      enum: ['JavaScript', 'Python', 'Java', 'C++', 'Go', 'TypeScript', 'Ruby', 'PHP'],
      default: 'JavaScript'
    },

    // Status information
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Wrong Answer', 'Runtime Error', 'Time Limit Exceeded', 'Compile Error'],
      default: 'Pending'
    },
    isAccepted: {
      type: Boolean,
      default: false
    },
    acceptedAt: Date,

    // Test case results
    testCaseResults: [TestCaseResultSchema],
    testCasesPassed: {
      type: Number,
      default: 0
    },
    totalTestCases: {
      type: Number,
      default: 0
    },

    // Performance metrics
    executionTime: {
      type: Number,
      default: 0 // in milliseconds
    },
    memoryUsed: {
      type: Number,
      default: 0 // in MB
    },
    runtimePercentile: Number,
    memoryPercentile: Number,

    // Code analysis
    lineCount: {
      type: Number,
      default: 0
    },
    characterCount: {
      type: Number,
      default: 0
    },

    // Error details
    errorMessage: String,
    compileError: String,
    feedback: String,

    // Submission history (all attempts)
    attempts: [SubmissionAttemptSchema],
    attemptCount: {
      type: Number,
      default: 1
    },

    // Scoring
    pointsEarned: {
      type: Number,
      default: 0
    },
    quality: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },

    // User metadata
    difficulty: String,
    category: String,

    createdAt: {
      type: Date,
      default: Date.now,
      index: true
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Index for common queries
CodingSubmissionSchema.index({ userId: 1, problemId: 1 });
CodingSubmissionSchema.index({ userId: 1, status: 1 });
CodingSubmissionSchema.index({ userId: 1, isAccepted: 1 });
CodingSubmissionSchema.index({ problemId: 1, status: 1 });

module.exports = mongoose.model('CodingSubmission', CodingSubmissionSchema);
