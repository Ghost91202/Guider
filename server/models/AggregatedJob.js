const mongoose = require('mongoose');

const AggregatedJobSchema = new mongoose.Schema(
  {
    jobId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, index: true },
    company: { type: String, required: true, index: true },
    jobType: { type: String, enum: ['government', 'private', 'startup', 'ngo'], default: 'private', index: true },
    location: { type: String, index: true },
    locationType: { type: String, enum: ['on-site', 'remote', 'hybrid'], default: 'on-site' },
    salaryMin: Number,
    salaryMax: Number,
    salaryCurrency: { type: String, default: 'INR' },
    experienceMin: Number,
    experienceMax: Number,
    skillsRequired: [String],
    jobDescription: String,
    responsibilities: [String],
    qualifications: [String],
    benefits: [String],
    source: { type: String, enum: ['ncs', 'upsc', 'ssc', 'state-psc', 'employment-news', 'greenhouse', 'lever', 'workday', 'jooble', 'remotive', 'adzuna', 'company-career', 'ai-powered'], required: true, index: true },
    sourceJobId: String,
    applyUrl: { type: String, required: true },
    postedDate: { type: Date, index: true },
    expiryDate: { type: Date, index: true },
    scrapedAt: { type: Date, default: Date.now },
    category: String,
    experienceLevel: { type: String, enum: ['entry', 'mid', 'senior', 'executive'] },
    jobTags: [String],
    rolesMatching: [String],
    extractionConfidence: { type: Number, default: 0 },
    aiProcessedAt: Date,
    isDuplicate: { type: Boolean, default: false },
    duplicateOf: mongoose.Schema.Types.ObjectId,
    isActive: { type: Boolean, default: true, index: true },
    isExpired: { type: Boolean, default: false },
    viewCount: { type: Number, default: 0 },
    applicantCount: { type: Number, default: 0 },
    relevanceScore: Number
  },
  { timestamps: true }
);

AggregatedJobSchema.index({ jobType: 1, isActive: 1 });
AggregatedJobSchema.index({ skillsRequired: 1, jobType: 1 });
AggregatedJobSchema.index({ postedDate: -1, isActive: 1 });

module.exports = mongoose.model('AggregatedJob', AggregatedJobSchema);
