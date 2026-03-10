require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const CandidateProfile = require('../models/CandidateProfile');
const Job = require('../models/Job');
const LearningModule = require('../models/LearningModule');
const Company = require('../models/Company');

(async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider';
    await mongoose.connect(mongoUri);

    console.log('Clearing all collections...');
    await User.deleteMany({});
    await CandidateProfile.deleteMany({});
    await Job.deleteMany({});
    await LearningModule.deleteMany({});
    await Company.deleteMany({});

    console.log('✅ All collections cleared');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
