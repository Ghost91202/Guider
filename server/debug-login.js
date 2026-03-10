const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/guider';

async function debugLogin() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    const email = 'karansharma8543@gmail.com';
    const password = '123456789';

    console.log(`🔍 Debugging login for email: ${email}`);
    console.log(`   Password: ${password}\n`);

    // Find user
    let user = await User.findOne({ email });
    if (!user) {
      console.error('❌ User NOT found by email');
      user = await User.findOne({ phone: email });
      if (!user) {
        console.error('❌ User NOT found by phone either');
        await mongoose.connection.close();
        return;
      }
      console.log('✅ User found by phone');
    } else {
      console.log('✅ User found by email');
    }

    console.log(`\n📋 User Details:`);
    console.log(`   - ID: ${user._id}`);
    console.log(`   - Name: ${user.name}`);
    console.log(`   - Email: ${user.email}`);
    console.log(`   - Phone: ${user.phone}`);
    console.log(`   - Role: ${user.role}`);
    console.log(`   - Password Hash: ${user.password?.substring(0, 50)}...`);
    console.log(`   - Password Hash Length: ${user.password?.length}`);

    // Test password comparison
    console.log(`\n🔐 Testing Password Comparison:`);
    console.log(`   - Plain password: "${password}"`);
    console.log(`   - Password length: ${password.length}`);

    const isMatch = await user.comparePassword(password);
    console.log(`   - Password matches: ${isMatch}`);

    // Also test bcrypt directly
    const directMatch = await bcrypt.compare(password, user.password);
    console.log(`   - Direct bcrypt check: ${directMatch}`);

    // Try hashing the password to see what we get
    console.log(`\n🔄 Password Hashing Test:`);
    const testHash = await bcrypt.hash(password, 10);
    console.log(`   - New hash: ${testHash}`);
    const newHashMatch = await bcrypt.compare(password, testHash);
    console.log(`   - New hash matches: ${newHashMatch}`);

    if (!isMatch) {
      console.error(`\n❌ PASSWORD MISMATCH - Login will fail!`);
      console.log(`\nTrying to fix by updating password...`);
      // DO NOT hash here - the pre-save hook will do it
      user.password = password;
      await user.save();
      console.log(`✅ Password updated`);

      // Verify fix
      const newIsMatch = await user.comparePassword(password);
      console.log(`✅ Password now matches: ${newIsMatch}`);
    } else {
      console.log(`\n✅ Password matches! Login should work.`);
    }

    // Test with phone number as login identifier
    console.log(`\n📱 Testing login with phone number (${user.phone}):`);
    let phoneUser = await User.findOne({ phone: user.phone });
    if (phoneUser) {
      const phoneMatch = await phoneUser.comparePassword(password);
      console.log(`   - Phone login password matches: ${phoneMatch}`);
    }

    await mongoose.connection.close();
    console.log('\n✅ Debug complete!');
  } catch (err) {
    console.error('❌ Error:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
}

debugLogin();
