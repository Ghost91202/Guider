const mongoose = require('mongoose');

const InterviewQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: [
        'Technical Interview Questions',
        'HR Interview Questions',
        'Behavioral Interview Questions',
        'System Design Questions',
        'Situational Questions'
      ],
      required: true,
      index: true
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium'
    },
    roleApplicability: [
      {
        type: String,
        enum: [
          'Frontend Developer',
          'Backend Developer',
          'Full Stack Developer',
          'Data Scientist',
          'DevOps Engineer',
          'Product Manager',
          'UX Designer',
          'QA Engineer',
          'Mobile Developer'
        ]
      }
    ],
    sampleAnswer: {
      type: String,
      required: true
    },
    keyPoints: [String],
    tips: [String],
    commonMistakes: [String],
    followUpQuestions: [String],
    resources: [
      {
        title: String,
        url: String,
        type: String // 'article', 'video', 'documentation'
      }
    ],
    attemptCount: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    company: {
      type: String,
      default: 'General'
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.models.InterviewQuestion || mongoose.model('InterviewQuestion', InterviewQuestionSchema);
