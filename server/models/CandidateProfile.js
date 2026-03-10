const mongoose = require('mongoose');

const candidateProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    // Personal Information
    fullName: String,
    email: String,
    phone: String,
    profilePhoto: String,

    // Professional Information
    currentRole: String,
    yearsOfExperience: {
      type: Number,
      default: 0,
    },
    preferredJobType: {
      type: [String],
      enum: ['full-time', 'part-time', 'contract', 'freelance', 'remote'],
      default: [],
    },
    preferredLocations: [String],
    expectedSalary: {
      type: Number,
      default: 0,
    },
    salaryCurrency: {
      type: String,
      default: 'USD',
    },
    salaryNegotiable: {
      type: Boolean,
      default: true,
    },

    // Skills (with detailed information)
    skills: [
      {
        _id: false,
        skillName: String,
        proficiencyLevel: {
          type: String,
          enum: ['beginner', 'intermediate', 'advanced', 'expert'],
          default: 'intermediate',
        },
        yearsOfExperience: {
          type: Number,
          default: 0,
        },
        endorsements: {
          type: Number,
          default: 0,
        },
      },
    ],

    // Education
    education: [
      {
        _id: false,
        degree: String,
        institution: String,
        graduationYear: Number,
        fieldOfStudy: String,
        description: String,
      },
    ],

    // Work Experience
    workExperience: [
      {
        _id: false,
        company: String,
        role: String,
        startDate: Date,
        endDate: Date,
        currentlyWorking: {
          type: Boolean,
          default: false,
        },
        description: String,
        technologies: [String],
      },
    ],

    // Projects
    projects: [
      {
        _id: false,
        projectName: String,
        description: String,
        technologies: [String],
        startDate: Date,
        endDate: Date,
        githubLink: String,
        liveLink: String,
      },
    ],

    // Files & Links
    resumeFile: String, // URL
    linkedinUrl: String,
    githubUrl: String,
    portfolioUrl: String,
    personalWebsite: String,

    // Job Preferences
    jobSearchStatus: {
      type: String,
      enum: ['actively-looking', 'open-to-opportunities', 'not-looking', 'passive'],
      default: 'actively-looking',
    },
    noticeperiod: {
      type: Number,
      default: 30, // days
    },
    isImmediateJoiner: {
      type: Boolean,
      default: false,
    },

    // Auto-Apply Settings
    autoApplyEnabled: {
      type: Boolean,
      default: true,
    },
    autoApplyThreshold: {
      type: Number,
      default: 75, // minimum match percentage
      min: 0,
      max: 100,
    },
    autoApplyCategories: [String], // job categories allowed for auto-apply
    autoApplyPreferredCompanies: [String], // only apply to these companies
    autoApplyBlacklist: [String], // companies to never apply to

    // Profile Completion & Stats
    profileCompletion: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    totalApplications: {
      type: Number,
      default: 0,
    },
    autoApplications: {
      type: Number,
      default: 0,
    },
    successfulApplications: {
      type: Number,
      default: 0,
    },
    interviewInvites: {
      type: Number,
      default: 0,
    },

    // Visibility & Privacy
    isPublic: {
      type: Boolean,
      default: true,
    },
    showEmail: {
      type: Boolean,
      default: false,
    },
    showPhone: {
      type: Boolean,
      default: false,
    },

    // Notifications
    emailNotifications: {
      type: Boolean,
      default: true,
    },
    pushNotifications: {
      type: Boolean,
      default: true,
    },

    // Last Updated
    lastProfileUpdate: Date,
    lastAutoApplyRun: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('CandidateProfile', candidateProfileSchema);
