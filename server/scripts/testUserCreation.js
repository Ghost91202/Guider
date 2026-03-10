require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

(async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider';
    await mongoose.connect(mongoUri);

    // Delete existing test user
    await User.deleteOne({ email: 'testuser@example.com' });

    // Create new user
    console.log('Creating user with password: testpass123');
    const user = await User.create({
      name: 'Test User',
      email: 'testuser@example.com',
      phone: '+1-555-9999',
      password: 'testpass123',
      role: 'jobseeker'
    });

    console.log('User created, password field:', user.password.substring(0, 50) + '...');

    // Fetch from database
    const fetched = await User.findById(user._id);
    console.log('Fetched from DB, password field:', fetched.password.substring(0, 50) + '...');

    // Test comparison
    const match = await fetched.comparePassword('testpass123');
    console.log('Password match:', match);

    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
