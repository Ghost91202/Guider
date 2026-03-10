const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },

  // Resume Content
  headline: String,
  summary: String,
  experience: [{
    companyName: String,
    jobTitle: String,
    location: String,
    startDate: Date,
    endDate: Date,
    currentlyWorking: Boolean,
    description: String,
    responsibilities: [String]
  }],
  education: [{
    schoolName: String,
    degree: String,
    field: String,
    graduationDate: Date,
    grade: String
  }],
  skills: [String],
  certifications: [{
    name: String,
    issuer: String,
    issueDate: Date,
    expiryDate: Date
  }],
  languages: [{
    language: String,
    proficiency: String
  }],

  // Resume Properties
  isDefault: { type: Boolean, default: false },
  isPublic: { type: Boolean, default: true },

  // Parsed Data
  parsedSkills: [String],
  extractedExperience: [String],
  resumeStrengthScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },

  // Usage Tracking
  usedInApplications: { type: Number, default: 0 },
  lastUsedAt: Date,

  // Metadata
  fileType: String, // pdf, docx, etc.
  fileSize: Number
});

resumeSchema.index({ candidateId: 1, uploadedAt: -1 });
resumeSchema.index({ isDefault: 1 });

module.exports = mongoose.model('Resume', resumeSchema);
