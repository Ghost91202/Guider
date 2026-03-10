const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
      refreshToken: { type: String },
    // Subscription fields
    subscriptionPlan: { type: String, enum: ['free', 'trial', 'pro', 'enterprise'], default: 'trial' },
    subscriptionStatus: { type: String, enum: ['active', 'inactive', 'cancelled', 'expired'], default: 'active' },
    subscriptionExpiry: { type: Date },
    billingCycle: { type: String, enum: ['monthly', 'yearly'], default: 'monthly' },

    // Trial subscription fields
    trialStartDate: { type: Date },
    trialExpiryDate: { type: Date },
    trialNotificationsSent: { type: [String], default: [] }, // tracks which notifications were sent (e.g., ['7-day', '3-day', '1-day'])
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, sparse: true },
  phone: { type: String, required: true, unique: true, sparse: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['jobseeker', 'recruiter', 'admin', 'moderator', 'super_admin'], default: 'jobseeker' },
  adminLevel: { type: String, enum: ['admin', 'moderator', 'super_admin', null], default: null },
  permissions: { type: [String], default: [] }, // e.g. ['manage_problems', 'manage_users', 'manage_all']
  lastAdminAction: { type: Date, default: null },
  adminActionLog: [{ action: String, target: String, timestamp: Date, details: mongoose.Schema.Types.Mixed }],

  // Profile fields for job seeker
  title: String, // e.g. "Senior React Developer"
  bio: String,
  skills: [String],
  experience: [{
    company: String,
    position: String,
    startDate: Date,
    endDate: Date,
    description: String
  }],
  education: [{
    school: String,
    degree: String,
    field: String,
    graduationDate: Date
  }],
  resume: String, // URL to uploaded resume
  profilePicture: String, // URL
  location: String,

  // MFA fields
  mfaEnabled: { type: Boolean, default: false },
  mfaMethod: { type: String, enum: ['sms', 'email', 'none'], default: 'none' },
  mfaPhoneVerified: { type: Boolean, default: false },
  mfaEmailVerified: { type: Boolean, default: false },

  // OAuth fields
  oauthProvider: { type: String, enum: ['local', 'google', 'github', 'linkedin'], default: 'local' },
  googleId: { type: String, sparse: true, unique: true },
  githubId: { type: String, sparse: true, unique: true },
  linkedinId: { type: String, sparse: true, unique: true },
  oauthEmail: { type: String, sparse: true },
  oauthPhotoUrl: String,

  // Recruiter / employer membership
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  companyName: String,
  companyWebsite: String,
  jobsPosted: { type: Number, default: 0 },

  // Company Branding (Premium Feature)
  companyAbout: String,
  companyCulture: String,
  companyBenefits: [String],
  companyLogo: String,
  companyCoverImage: String,
  companySocialLinks: {
    linkedin: String,
    twitter: String,
    facebook: String,
    instagram: String
  },

  // Advanced Candidate Search Fields
  // Current Work Info
  currentCompany: String,
  currentJobTitle: String,
  previousCompany: String,
  industry: String,

  // Location Info
  currentLocation: String,
  preferredLocations: [String],
  willingToRelocate: { type: Boolean, default: false },

  // Experience Details
  totalExperienceYears: { type: Number, default: 0 },
  relevantExperienceYears: { type: Number, default: 0 },

  // Skills with depth
  skillsWithExperience: [{
    skill: String,
    yearsOfExperience: Number,
    proficiencyLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'] },
    lastUsed: Date
  }],
  programmingLanguages: [String],
  frameworks: [String],
  tools: [String],

  // Education Details
  certifications: [{
    name: String,
    issuer: String,
    issueDate: Date,
    expiryDate: Date,
    credentialURL: String
  }],

  // Salary
  currentSalary: Number,
  expectedSalary: Number,
  currency: { type: String, default: 'USD' },
  salaryNegotiable: { type: Boolean, default: true },

  // Availability
  noticePeriod: { type: String, enum: ['Immediate', '15 days', '30 days', '60 days', '90 days'], default: '30 days' },
  isImmediateJoiner: { type: Boolean, default: false },
  activeLookingForJob: { type: Boolean, default: false },
  openToOpportunities: { type: Boolean, default: true },

  // Work Preferences
  workMode: { type: String, enum: ['Remote', 'Hybrid', 'Onsite', 'Flexible'], default: 'Flexible' },
  preferredShift: { type: String, enum: ['Morning', 'Evening', 'Night', 'Flexible'], default: 'Flexible' },

  // Professional Links
  githubProfile: String,
  linkedinProfile: String,
  portfolioWebsite: String,
  numberOfJobChanges: { type: Number, default: 0 },
  managementExperience: { type: Boolean, default: false },
  teamSizeManaged: Number,

  // Resume & Activity
  resumeKeywords: [String],
  resumeContent: String,
  profileLastUpdated: { type: Date, default: Date.now },
  lastLoginDate: Date,
  profileCompleteness: { type: Number, default: 0, min: 0, max: 100 },
  isActive: { type: Boolean, default: true },
  searchTags: [String],

  // Recruiter saved searches
  savedSearches: [{
    name: String,
    filters: mongoose.Schema.Types.Mixed,
    createdAt: { type: Date, default: Date.now }
  }],

  // Recruiter saved candidates
  savedCandidates: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],

  // Invitations received (for jobseekers)
  invitations: [{
    from: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    fromName: String,
    fromEmail: String,
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    message: String,
    sentAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
    expiresAt: Date
  }],

  // Invites sent (for recruiters)
  sentInvites: [{
    to: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    toName: String,
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    sentAt: { type: Date, default: Date.now }
  }],

  // Auto Apply Settings
  autoApplySettings: {
    autoApplyEnabled: { type: Boolean, default: false },
    minMatchScore: { type: Number, default: 75 },
    maxApplicationsPerDay: { type: Number, default: 5 },
    maxApplicationsPerWeek: { type: Number, default: 20 },
    avoidReapplyDays: { type: Number, default: 30 },
    ignoreManualQuestionJobs: { type: Boolean, default: true },
    respectSalaryExpectation: { type: Boolean, default: false },
    salaryExpectation: { type: Number, default: 0 },
  },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Remove old indexes before save
userSchema.pre('save', async function(next) {
  // Hash password only if modified
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  this.updatedAt = new Date();
  next();
});

// Add indexes for better query performance
userSchema.index({ role: 1, isActive: 1 });
userSchema.index({ email: 1 }, { unique: true, sparse: true });
userSchema.index({ totalExperienceYears: 1 });
userSchema.index({ expectedSalary: 1 });
userSchema.index({ currentLocation: 1 });
userSchema.index({ skills: 1 });
userSchema.index({ programmingLanguages: 1 });
userSchema.index({ frameworks: 1 });
userSchema.index({ 'education.degree': 1 });
userSchema.index({ noticePeriod: 1 });
userSchema.index({ workMode: 1 });
userSchema.index({ activeLookingForJob: 1 });
userSchema.index({ profileCompleteness: 1 });
userSchema.index({ profileLastUpdated: -1 });
userSchema.index({ lastLoginDate: -1 });
// Text index for resume content - enables fast keyword search
userSchema.index({ resumeContent: 'text', name: 'text', skills: 'text' });
// Compound indexes for common search combinations
userSchema.index({ role: 1, totalExperienceYears: 1, expectedSalary: 1 });
userSchema.index({ role: 1, currentLocation: 1, totalExperienceYears: 1 });
userSchema.index({ role: 1, skills: 1, totalExperienceYears: 1 });

userSchema.methods.comparePassword = function(password) {
  return bcrypt.compare(password, this.password);
};

// Return safe user object without sensitive fields
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.mfaSecret;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
