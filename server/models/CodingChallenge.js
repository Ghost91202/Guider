const mongoose = require('mongoose');

const TestCaseSchema = new mongoose.Schema({
  input: String,
  expectedOutput: String,
  description: String,
  isVisible: { type: Boolean, default: true }
});

const CodingChallengeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      index: true
    },
    description: {
      type: String,
      required: true
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
      index: true
    },
    topic: {
      type: String,
      enum: [
        'Arrays',
        'Strings',
        'Trees',
        'Graphs',
        'Dynamic Programming',
        'Sorting',
        'Searching',
        'Hash Tables',
        'Linked Lists',
        'Stacks & Queues',
        'Greedy',
        'Math',
        'Bit Manipulation',
        'System Design'
      ],
      required: true,
      index: true
    },
    role: {
      type: String,
      enum: [
        'Frontend Developer',
        'Backend Developer',
        'Full Stack Developer',
        'Data Scientist',
        'Mobile Developer'
      ],
      default: 'Backend Developer'
    },
    problemStatement: {
      type: String,
      required: true
    },
    constraints: [String],
    hints: [String],
    sampleInput: String,
    sampleOutput: String,
    explanation: String,
    fullSolution: {
      code: String,
      language: String,
      explanation: String,
      timeComplexity: String,
      spaceComplexity: String
    },
    testCases: [TestCaseSchema],
    followUpQuestions: [String],
    resources: [
      {
        title: String,
        url: String,
        type: String
      }
    ],
    successRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    attemptCount: {
      type: Number,
      default: 0
    },
    acceptedCount: {
      type: Number,
      default: 0
    },
    company: {
      type: String,
      default: 'General'
    },
    tags: [String],
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('CodingChallenge', CodingChallengeSchema);
