const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Company = require('./models/Company');
require('dotenv').config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/guider';

async function setupTestUsers() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    // Test users
    const testUsers = [
      {
        name: 'Karan Sharma',
        email: 'karansharma8543@gmail.com',
        phone: '9876543210',
        password: '123456789',
        role: 'candidate'
      },
      {
        name: 'Karan Recruiter',
        email: 'karan.recruiter@example.com',
        phone: '9876543211',
        password: '123456789',
        role: 'recruiter'
      },
      {
        name: 'Test Candidate',
        email: 'testcandidate@example.com',
        phone: '9876543212',
        password: 'TestPass123',
        role: 'jobseeker'
      },
      {
        name: 'Test Recruiter',
        email: 'testrecruiter@example.com',
        phone: '9876543213',
        password: 'TestPass123',
        role: 'recruiter'
      }
    ];

    console.log('📝 Creating/Updating test users...\n');

    for (const testUser of testUsers) {
      let user = await User.findOne({ email: testUser.email });

      if (user) {
        console.log(`⚠️  User already exists: ${testUser.email}`);
        // Update password if needed - DO NOT hash here, let pre-save hook do it
        user.password = testUser.password;
        user.role = testUser.role === 'candidate' ? 'jobseeker' : testUser.role;
        await user.save();
        console.log(`   ✅ Updated password for: ${testUser.email}`);
      } else {
        // Create new user - DO NOT hash here, let pre-save hook do it
        const newUser = new User({
          name: testUser.name,
          email: testUser.email,
          phone: testUser.phone,
          password: testUser.password,
          role: testUser.role === 'candidate' ? 'jobseeker' : testUser.role,
          oauthProvider: 'local'
        });

        // Create/assign company for recruiters
        if (testUser.role === 'recruiter') {
          let company = await Company.findOne({ name: 'Test Company' });
          if (!company) {
            company = new Company({ name: 'Test Company', website: 'https://testcompany.com' });
            await company.save();
          }
          newUser.company = company._id;
          newUser.companyName = 'Test Company';
        }

        await newUser.save();
        console.log(`✅ Created user: ${testUser.email}`);
        console.log(`   - Name: ${testUser.name}`);
        console.log(`   - Role: ${testUser.role === 'candidate' ? 'jobseeker' : testUser.role}`);
        console.log(`   - Password: ${testUser.password}\n`);
      }
    }

    console.log('\n=== Test Credentials ===');
    console.log('Candidate Login:');
    console.log('  Email: karansharma8543@gmail.com');
    console.log('  Password: 123456789\n');

    console.log('Recruiter Login:');
    console.log('  Email: karan.recruiter@example.com');
    console.log('  Password: 123456789\n');

    // Verify users were created
    console.log('🔍 Verifying users in database...\n');
    const allUsers = await User.find({ role: { $in: ['jobseeker', 'recruiter'] } }).select('name email role phone');
    allUsers.forEach(user => {
      console.log(`✅ ${user.role.toUpperCase()}: ${user.name} (${user.email})`);
    });

    await mongoose.connection.close();
    console.log('\n✅ Setup complete! You can now test login.');
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

setupTestUsers();
