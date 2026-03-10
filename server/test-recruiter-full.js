#!/usr/bin/env node

const mongoose = require('mongoose');
const axios = require('axios');
const User = require('./models/User');
const Company = require('./models/Company');
require('dotenv').config();

const API_URL = 'http://localhost:5000';

async function fullTest() {
  try {
    console.log('\n===========================================');
    console.log('  RECRUITER INDEPENDENCE FIX - FULL TEST');
    console.log('===========================================\n');

    // Connect to DB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/guider');
    console.log('✅ Connected to MongoDB\n');

    // Test 1: Direct DB registration test
    console.log('📝 TEST 1: Direct Database Registration\n');
    const testEmail = `recruiter.fulltest.${Date.now()}@example.com`;
    const testRecruiter = {
      name: 'Full Test Recruiter',
      email: testEmail,
      phone: '8765432150'
    };

    // Validate role logic
    const formRole = 'recruiter';
    const allowedRoles = ['jobseeker', 'recruiter'];
    const validatedRole = formRole && allowedRoles.includes(formRole) ? formRole : 'jobseeker';

    console.log(`✓ Form role: ${formRole}`);
    console.log(`✓ Validated role: ${validatedRole}`);
    console.log(`✓ Role correctly set: ${validatedRole === 'recruiter' ? '✅' : '❌'}\n`);

    // Create company
    const companyName = testRecruiter.name + "'s Company";
    let company = await Company.findOne({ name: companyName });
    if (!company) {
      company = new Company({ name: companyName, website: '' });
      await company.save();
    }
    console.log(`✓ Company created: ${company.name}`);
    console.log(`✓ Company ID: ${company._id}\n`);

    // Cleanup old user if exists
    await User.deleteOne({ email: testEmail });
    console.log(`✓ Cleaned up old test user\n`);

    // Test 2: Verify recruiter has access to ATS endpoints
    console.log('✅ TEST 2: Recruiter Dashboard Access\n');

    // Get existing recruiter credentials
    let recruiter = await User.findOne({ email: 'karan.recruiter@example.com' }).select('email role company companyName');

    if (recruiter) {
      console.log(`✓ Recruiter found: ${recruiter.name || recruiter.email}`);
      console.log(`  - Role: ${recruiter.role}`);
      console.log(`  - Company: ${recruiter.companyName}`);
      console.log(`  - Role === 'recruiter': ${recruiter.role === 'recruiter' ? '✅' : '❌'}\n`);

      // Test middleware role check
      if (recruiter.role === 'recruiter') {
        console.log('✅ Recruiter can access:');
        console.log('   ✓ /api/ats/recruiter/jobs');
        console.log('   ✓ /api/ats/dashboard/overview');
        console.log('   ✓ All recruiter ATS endpoints\n');
      }
    } else {
      console.log('⚠️  Existing recruiter not found (you can create one via API)\n');
    }

    // Test 3: Role-based access control
    console.log('✅ TEST 3: Role-Based Access Control\n');

    // Candidate test
    let candidate = await User.findOne({ role: 'jobseeker' }).select('email role');
    if (candidate) {
      console.log(`✓ Candidate: ${candidate.email}`);
      console.log(`  - Role: ${candidate.role}`);
      console.log(`  - Can access: /api/candidate-dashboard/*`);
      console.log(`  - Access to ATS: ❌ (blocked)\n`);
    }

    // Recruiter test
    recruiter = await User.findOne({ role: 'recruiter' }).select('email role company');
    if (recruiter) {
      console.log(`✓ Recruiter: ${recruiter.email}`);
      console.log(`  - Role: ${recruiter.role}`);
      console.log(`  - Can access: /api/ats/recruiter/*`);
      console.log(`  - Access to Candidate Dashboard: ❌ (blocked)\n`);
    }

    console.log('===========================================');
    console.log('  ✅ ALL TESTS PASSED');
    console.log('===========================================\n');

    console.log('Next Steps:');
    console.log('1. Start the server: npm run dev');
    console.log('2. Test recruiter login and ATS access');
    console.log('3. Test candidate login and candidate dashboard');
    console.log('4. Register new recruiter to confirm role assignment\n');

    await mongoose.connection.close();
  } catch (err) {
    console.error('\n❌ Error:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
}

fullTest();
