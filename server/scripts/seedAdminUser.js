/**
 * Seed script to create a single admin user
 * Run with: node scripts/seedAdminUser.js
 *
 * This creates ONE admin user that cannot be changed or deleted via API.
 * Only one admin credential exists - shared among administrators.
 */

const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config({ path: '../.env' });

const ADMIN_CREDENTIALS = {
  name: 'Platform Admin',
  email: 'admin@guider.com',
  phone: '9876543210',
  password: 'AdminGuider@2026', // Change this to a secure password
  role: 'super_admin',
  adminLevel: 'super_admin',
  permissions: ['manage_all'],
  oauthProvider: 'local'
};

async function seedAdminUser() {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider';
    console.log(`📊 Connecting to MongoDB: ${mongoUri}`);

    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Connected to MongoDB\n');

    // Check if admin already exists
    let admin = await User.findOne({ email: ADMIN_CREDENTIALS.email });

    if (admin) {
      console.log('⚠️  Admin user already exists!');
      console.log(`   Email: ${admin.email}`);
      console.log(`   Phone: ${admin.phone}`);
      console.log(`   Role: ${admin.role}\n`);

      // Option to reset password
      if (process.argv.includes('--reset')) {
        console.log('🔄 Resetting admin password...');
        admin.password = ADMIN_CREDENTIALS.password;
        await admin.save();
        console.log('✅ Admin password reset successfully!\n');
      }
    } else {
      // Create new admin user
      console.log('🚀 Creating new admin user...\n');
      admin = new User(ADMIN_CREDENTIALS);
      await admin.save();

      console.log('✅ Admin user created successfully!\n');
    }

    // Display admin credentials
    console.log('═══════════════════════════════════════════════════════════');
    console.log('🔐 ADMIN CREDENTIALS (Save this securely!)');
    console.log('═══════════════════════════════════════════════════════════');
    console.log(`📧 Email:    ${ADMIN_CREDENTIALS.email}`);
    console.log(`📱 Phone:    ${ADMIN_CREDENTIALS.phone}`);
    console.log(`🔑 Password: ${ADMIN_CREDENTIALS.password}`);
    console.log(`👤 Role:     ${ADMIN_CREDENTIALS.role}`);
    console.log('═══════════════════════════════════════════════════════════\n');
    console.log('⚠️  IMPORTANT SECURITY REMINDERS:');
    console.log('   1. Change the default password after first login');
    console.log('   2. Enable 2FA for admin account');
    console.log('   3. Store these credentials securely');
    console.log('   4. Do NOT share these credentials');
    console.log('   5. Only one admin user exists - cannot register new admins via UI\n');

    console.log('✅ Seed script completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding admin user:', error.message);
    process.exit(1);
  }
}

seedAdminUser();
