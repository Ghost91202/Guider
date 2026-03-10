const mongoose = require('mongoose');

// Learning Roadmap Schema
const learningRoadmapSchema = new mongoose.Schema({
  jobRole: {
    type: String,
    required: true,
    enum: ['Backend Developer', 'Frontend Developer', 'Full Stack Developer', 'Data Scientist', 'DevOps Engineer']
  },
  title: String,
  description: String,
  stages: [{
    stageId: Number,
    name: String,
    duration: String,
    skills: [String],
    resources: [{
      title: String,
      type: String,
      link: String,
      hours: Number
    }],
    challenges: [String]
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// User Learning Progress Schema
const userLearningProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  questionsAttempted: { type: Number, default: 0 },
  questionsCorrect: { type: Number, default: 0 },
  codingProblemsSolved: { type: Number, default: 0 },
  mockInterviewsCompleted: { type: Number, default: 0 },
  totalLearningPoints: { type: Number, default: 0 },
  streakDays: { type: Number, default: 0 },
  lastActivityDate: Date,
  currentStudyPlan: mongoose.Schema.Types.ObjectId,
  targetJobRole: String,
  accuracyRate: { type: Number, default: 0 },
  rank: { type: Number, default: 9999 },
  weekScore: { type: Number, default: 0 },
  monthScore: { type: Number, default: 0 },
  totalSessions: { type: Number, default: 0 },
  hoursSpent: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Leaderboard Scores Schema
const leaderboardScoreSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  userName: String,
  userEmail: String,
  totalPoints: { type: Number, default: 0 },
  weekScore: { type: Number, default: 0 },
  monthScore: { type: Number, default: 0 },
  rank: Number,
  streakDays: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Study Plan Schema
const studyPlanSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  jobRole: String,
  duration: Number,
  startDate: Date,
  endDate: Date,
  tasks: [{
    taskId: String,
    name: String,
    resourceId: mongoose.Schema.Types.ObjectId,
    completed: { type: Boolean, default: false },
    completedDate: Date
  }],
  completionPercentage: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Job Skill Requirements Schema
const jobSkillRequirementsSchema = new mongoose.Schema({
  jobRole: {
    type: String,
    required: true,
    unique: true
  },
  requiredSkills: [String],
  optionalSkills: [String],
  experienceLevel: String,
  createdAt: { type: Date, default: Date.now }
});

// Company Interview Guide Schema
const companyInterviewGuideSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
    unique: true
  },
  interviewStages: [String],
  commonQuestions: [String],
  preparationTips: [String],
  difficultyLevel: String,
  duration: String,
  createdAt: { type: Date, default: Date.now }
});

// User Daily Challenge Progress Schema
const userDailyProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: Date,
  challengeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DailyChallenge'
  },
  tasksCompleted: [String],
  pointsEarned: { type: Number, default: 0 },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// Code Submissions Schema
const codeSubmissionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  problemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CodingChallenge',
    required: true
  },
  code: String,
  language: String,
  status: { type: String, enum: ['passed', 'failed', 'error'], required: true },
  testsPassed: { type: Number, default: 0 },
  testsFailed: { type: Number, default: 0 },
  executionTime: Number,
  attempts: { type: Number, default: 1 },
  pointsAwarded: { type: Number, default: 0 },
  submittedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

// Mock Interview Sessions Schema
const mockInterviewSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  questions: [{
    questionId: mongoose.Schema.Types.ObjectId,
    question: String,
    userAnswer: String,
    isCorrect: Boolean,
    score: Number
  }],
  totalScore: { type: Number, default: 0 },
  accuracy: { type: Number, default: 0 },
  feedback: String,
  duration: Number,
  pointsAwarded: { type: Number, default: 0 },
  completedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

// Roadmap Progress Schema
const roadmapProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  roadmapId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LearningRoadmap',
    required: true
  },
  completedStages: [Number],
  currentStage: Number,
  progressPercentage: { type: Number, default: 0 },
  startedAt: Date,
  completedAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// User Learning Settings Schema
const userLearningSettingsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  preferredJobRole: String,
  learningGoals: [String],
  dailyPracticeReminder: { type: Boolean, default: true },
  autoStudyPlan: { type: Boolean, default: true },
  targetCompletionDate: Date,
  preferredDifficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  focusAreas: [String],
  notificationSettings: {
    emailNotifications: { type: Boolean, default: true },
    pushNotifications: { type: Boolean, default: true },
    weeklyReports: { type: Boolean, default: true }
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = {
  LearningRoadmap: mongoose.model('LearningRoadmap', learningRoadmapSchema),
  UserLearningProgress: mongoose.model('UserLearningProgress', userLearningProgressSchema),
  LeaderboardScore: mongoose.model('LeaderboardScore', leaderboardScoreSchema),
  StudyPlan: mongoose.model('StudyPlan', studyPlanSchema),
  JobSkillRequirements: mongoose.model('JobSkillRequirements', jobSkillRequirementsSchema),
  CompanyInterviewGuide: mongoose.model('CompanyInterviewGuide', companyInterviewGuideSchema),
  UserDailyProgress: mongoose.model('UserDailyProgress', userDailyProgressSchema),
  CodeSubmission: mongoose.model('CodeSubmission', codeSubmissionSchema),
  MockInterviewSession: mongoose.model('MockInterviewSession', mockInterviewSessionSchema),
  RoadmapProgress: mongoose.model('RoadmapProgress', roadmapProgressSchema),
  UserLearningSettings: mongoose.model('UserLearningSettings', userLearningSettingsSchema)
};
