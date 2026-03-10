const mongoose = require('mongoose');

const CompanyInterviewPrepSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      index: true
    },
    logo: String,
    description: String,
    website: String,
    interviewProcess: [
      {
        stageNumber: Number,
        stageName: String,
        description: String,
        duration: String,
        typicalQuestions: [String],
        tips: [String]
      }
    ],
    commonQuestions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'InterviewQuestion'
      }
    ],
    commonCodingProblems: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CodingChallenge'
      }
    ],
    roleGuides: [
      {
        role: String,
        focusAreas: [String],
        resources: [
          {
            title: String,
            url: String,
            type: String
          }
        ],
        tips: [String]
      }
    ],
    interviewTips: [String],
    companyCulture: String,
    salaryRange: String,
    benefits: [String],
    hiringRate: Number, // percentage
    averageInterviewTime: Number, // weeks to get response
    candidateReviews: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        rating: Number,
        comment: String,
        date: Date
      }
    ],
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('CompanyInterviewPrep', CompanyInterviewPrepSchema);
