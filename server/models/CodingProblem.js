const mongoose = require('mongoose');

const TestCaseSchema = new mongoose.Schema({
  input: {
    type: String,
    required: true
  },
  expectedOutput: {
    type: String,
    required: true
  },
  explanation: String,
  isVisible: {
    type: Boolean,
    default: true
  },
  isHidden: {
    type: Boolean,
    default: false
  }
});

const SolutionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  code: {
    type: String,
    required: true
  },
  language: String,
  explanation: String,
  upvotes: {
    type: Number,
    default: 0
  },
  downvotes: {
    type: Number,
    default: 0
  },
  comments: {
    type: Number,
    default: 0
  },
  timeComplexity: String,
  spaceComplexity: String,
  runtime: Number,
  memory: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const DiscussionCommentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  username: String,
  content: {
    type: String,
    required: true
  },
  upvotes: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const CodingProblemSchema = new mongoose.Schema(
  {
    // Basic Information
    title: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    problemId: {
      type: String,
      unique: true,
      sparse: true
    },
    description: {
      type: String,
      required: true
    },

    // Categorization
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: true,
      index: true
    },
    category: {
      type: String,
      enum: [
        'Arrays',
        'Strings',
        'Graphs',
        'Trees',
        'Dynamic Programming',
        'Recursion',
        'Greedy',
        'Hash Tables',
        'Linked Lists',
        'Stacks & Queues',
        'Heap',
        'Trie',
        'Binary Search',
        'Bit Manipulation',
        'Math',
        'System Design'
      ],
      required: true,
      index: true
    },
    tags: [String],
    companies: [String],
    topics: [String],

    // Problem Content
    problemStatement: {
      type: String,
      required: true
    },
    constraints: [String],
    examples: [
      {
        explanation: String,
        input: String,
        output: String
      }
    ],
    hints: [String],
    resources: [
      {
        title: String,
        url: String,
        type: {
          type: String,
          enum: ['Article', 'Video', 'Tutorial', 'Discussion']
        }
      }
    ],

    // Test Cases
    visibleTestCases: [TestCaseSchema],
    hiddenTestCases: [TestCaseSchema],
    testCases: [TestCaseSchema], // Deprecated - for backward compatibility

    // Editorial & Solutions
    editorial: {
      explanation: String,
      approach: String,
      complexity: {
        time: String,
        space: String
      },
      code: String,
      language: String
    },
    solutions: [SolutionSchema],

    // Discussion
    discussionThreads: [
      {
        title: String,
        content: String,
        userId: mongoose.Schema.Types.ObjectId,
        username: String,
        comments: [DiscussionCommentSchema],
        upvotes: Number,
        createdAt: Date
      }
    ],

    // Statistics
    statistics: {
      acceptanceRate: {
        type: Number,
        default: 0,
        min: 0,
        max: 100
      },
      totalSubmissions: {
        type: Number,
        default: 0
      },
      totalAccepted: {
        type: Number,
        default: 0
      },
      totalWrongAnswer: {
        type: Number,
        default: 0
      },
      totalRuntimeError: {
        type: Number,
        default: 0
      },
      totalTimeLimit: {
        type: Number,
        default: 0
      },
      averageRuntime: {
        type: Number,
        default: 0
      },
      averageMemory: {
        type: Number,
        default: 0
      }
    },

    // Metadata
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    isPremium: {
      type: Boolean,
      default: false
    },
    popularity: {
      type: Number,
      default: 0
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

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
CodingProblemSchema.index({ difficulty: 1, category: 1 });
CodingProblemSchema.index({ difficulty: 1, isActive: 1 });
CodingProblemSchema.index({ category: 1, isActive: 1 });

module.exports = mongoose.model('CodingProblem', CodingProblemSchema);
