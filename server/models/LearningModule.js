const mongoose = require('mongoose');

const learningModuleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'frontend',
        'backend',
        'fullstack',
        'devops',
        'database',
        'mobile',
        'cloud',
        'ai-ml',
        'data-science',
        'soft-skills',
        'career',
        'interview-prep',
        'coding',
        'design'
      ],
      index: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      index: true,
    },
    tags: {
      type: [String],
      default: [],
      index: true,
    },
    content: {
      type: String, // markdown or HTML
      required: true,
    },
    videoUrl: {
      type: String,
      default: null,
    },
    duration: {
      type: Number, // minutes
      default: 0,
    },
    resources: [
      {
        title: String,
        url: String,
        type: { type: String, enum: ['article', 'video', 'github', 'documentation'] },
      },
    ],
    quizzes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Quiz',
      },
    ],
    prerequisites: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LearningModule',
      },
    ],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
    enrolledCount: {
      type: Number,
      default: 0,
    },
    completedCount: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviews: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        rating: { type: Number, min: 1, max: 5 },
        comment: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('LearningModule', learningModuleSchema);
