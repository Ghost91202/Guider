require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

(async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider';
    await mongoose.connect(mongoUri);

    const user = await User.findOne({ email: 'john@example.com' });
    if (user) {
      console.log('User found:');
      console.log('Email:', user.email);
      console.log('Password hash:', user.password.substring(0, 50) + '...');

      // Test comparePassword
      const bcrypt = require('bcryptjs');
      const match = await bcrypt.compare('password123', user.password);
      console.log('Password matches (bcrypt.compare):', match);

      // Also try the method
      const methodMatch = await user.comparePassword('password123');
      console.log('comparePassword method result:', methodMatch);
    } else {
      console.log('User not found');
    }

    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();
