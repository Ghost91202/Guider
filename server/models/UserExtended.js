// Extension schema fields for Advanced Candidate Search
// To be integrated into User.js schema

const advancedUserFields = {
  // Current Work Info
  currentCompany: String,
  currentJobTitle: String,
  previousCompany: String,
  industry: String,

  // Location Info
  currentLocation: String,
  preferredLocations: [String], // Array of preferred locations
  willingToRelocate: { type: Boolean, default: false },

  // Experience Details
  totalExperienceYears: { type: Number, default: 0 },
  relevantExperienceYears: { type: Number, default: 0 },

  // Skills with depth tracking
  skillsWithExperience: [{
    skill: String,
    yearsOfExperience: Number,
    proficiencyLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert'], default: 'Intermediate' },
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

  // Salary Information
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

  // Professional Links & Details
  githubProfile: String,
  linkedinProfile: String,
  portfolioWebsite: String,
  resumeKeywords: [String], // Extracted keywords from resume for Boolean search
  resumeContent: String, // Full resume text for keyword search
  numberOfJobChanges: { type: Number, default: 0 },
  managementExperience: { type: Boolean, default: false },
  teamSizeManaged: Number,

  // Activity Tracking
  profileLastUpdated: { type: Date, default: Date.now },
  lastLoginDate: Date,
  profileCompleteness: { type: Number, default: 0, min: 0, max: 100 }, // 0-100%

  // Metadata for search optimization
  isActive: { type: Boolean, default: true },
  searchTags: [String], // For quick search categorization
};

module.exports = advancedUserFields;
