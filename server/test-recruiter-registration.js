#!/usr/bin/env node
const mongoose = require('mongoose');
const User = require('./models/User');
const Company = require('./models/Company');
require('dotenv').config();

async function testRecruiterRegistration() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/guider');
    console.log('✅ Connected\n');

    // Test data
    const testRecruiter = {
      name: 'Quality Assurance Recruiter',
      email: 'qa.recruiter.final@example.com',
      phone: '8765432109',
      password: 'TestPass123',
      role: 'recruiter'
    };

    // Delete if exists
    await User.deleteOne({ email: testRecruiter.email });
    console.log('🧹 Cleaned up old test user\n');

    // Simulate the NEW registration flow
    console.log('📝 Testing NEW registration flow with role = recruiter\n');

    // This is exactly what the fixed auth.js does
    const allowedRoles = ['jobseeker', 'recruiter'];
    const userRole = testRecruiter.role && allowedRoles.includes(testRecruiter.role) ? testRecruiter.role : 'jobseeker';

    console.log(`  Selected role: ${testRecruiter.role}`);
    console.log(`  Validated role: ${userRole}\n`);

    let user = new User({
      name: testRecruiter.name,
      email: testRecruiter.email,
      phone: testRecruiter.phone,
      password: testRecruiter.password,
      role: userRole,
      oauthProvider: 'local'
    });

    // Create company for recruiter
    if (userRole === 'recruiter') {
      console.log('  ➜ Recruiter detected, creating company...');
      let company = await Company.findOne({ name: testRecruiter.name + "'s Company" });
      if (!company) {
        company = new Company({
          name: testRecruiter.name + "'s Company",
          website: ''
        });
        await company.save();
      }
      user.company = company._id;
      user.companyName = company.name;
      console.log(`  ✅ Company assigned: ${company.name}\n`);
    }

    await user.save();
    console.log('✅ User saved to database\n');

    // Verify what was saved
    const saved = await User.findById(user._id).select('name email role company companyName');

    console.log('=== VERIFICATION ===\n');
    console.log(`✅ Name: ${saved.name}`);
    console.log(`✅ Email: ${saved.email}`);
    console.log(`✅ Role: ${saved.role}`);
    console.log(`✅ Company: ${saved.companyName}`);
    console.log(`   Company ID: ${saved.company}\n`);

    if (saved.role === 'recruiter' && saved.companyName) {
      console.log('🎉 SUCCESS: Recruiter created with full access!\n');
      console.log('Login with:');
      console.log(`  Email: ${testRecruiter.email}`);
      console.log(`  Password: ${testRecruiter.password}`);
      console.log(`  Role: ${saved.role}`);
      console.log(`  Company: ${saved.companyName}`);
    } else {
      console.log('❌ FAILED: Role or company not assigned correctly');
    }

    await mongoose.connection.close();
  } catch (err) {
    console.error('❌ Error:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
}

testRecruiterRegistration();
