const mongoose = require('mongoose');

const StageSchema = new mongoose.Schema({
  stageNumber: Number,
  stageName: String,
  description: String,
  duration: String, // e.g., "2 weeks"
  skills: [String],
  topics: [String],
  resources: [
    {
      title: String,
      type: String, // 'article', 'video', 'course', 'book'
      url: String,
      duration: String
    }
  ],
  practiceProblems: [mongoose.Schema.Types.ObjectId], // CodingChallenge IDs
  projects: [String],
  isCompleted: { type: Boolean, default: false },
  completedDate: Date
});

const LearningPathSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    targetRole: {
      type: String,
      enum: [
        'Frontend Developer',
        'Backend Developer',
        'Full Stack Developer',
        'Data Scientist',
        'DevOps Engineer'
      ],
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: String,
    totalDuration: String, // e.g., "30 days"
    stages: [StageSchema],
    currentStageIndex: {
      type: Number,
      default: 0
    },
    overallProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    startDate: {
      type: Date,
      default: Date.now
    },
    targetCompletionDate: Date,
    estimatedCompletionDate: Date,
    isActive: {
      type: Boolean,
      default: true
    },
    isCompleted: {
      type: Boolean,
      default: false
    },
    completedDate: Date,
    pointsEarned: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('LearningPath', LearningPathSchema);
