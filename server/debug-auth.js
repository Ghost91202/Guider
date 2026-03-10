const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

// Replace with the token from the browser console
const TOKEN = process.argv[2];

async function debugAuth() {
  try {
    if (!TOKEN) {
      console.error('❌ Please provide token as argument:');
      console.error('   node debug-auth.js "eyJhbGc..."');
      process.exit(1);
    }

    console.log('\n=== JWT Token Debugging ===\n');

    // Decode the token
    const decoded = jwt.verify(TOKEN, process.env.JWT_SECRET || 'secret');
    console.log('✅ Token is valid');
    console.log('   User ID from token:', decoded.id);
    console.log('   Token issued at:', new Date(decoded.iat * 1000).toISOString());
    console.log('   Token expires at:', new Date(decoded.exp * 1000).toISOString());

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/guider-db');
    console.log('\n✅ Connected to MongoDB\n');

    // Fetch user from database
    const user = await User.findById(decoded.id).select('_id name email role');

    if (!user) {
      console.error('❌ User NOT found in database:', decoded.id);
      process.exit(1);
    }

    console.log('✅ User found in database:');
    console.log('   _id:', user._id);
    console.log('   name:', user.name);
    console.log('   email:', user.email);
    console.log('   role:', user.role);

    // Check if recruiter
    console.log('\n=== Access Check ===');
    if (user.role === 'recruiter') {
      console.log('✅ User IS a recruiter - SHOULD have access to /api/ats/recruiter/*');
    } else {
      console.log(`❌ User is NOT a recruiter - role is "${user.role}" - DENIED access`);
      console.log('\n   Fix: Update user role to "recruiter"');
      console.log('   Command: node fix-recruiter-role.js');
    }

    await mongoose.connection.close();
  } catch (err) {
    console.error('\n❌ Error:', err.message);
    if (err.message.includes('jwt malformed')) {
      console.error('   → Token format is invalid');
    } else if (err.message.includes('invalid token')) {
      console.error('   → Token signature is invalid (JWT_SECRET mismatch?)');
    } else if (err.message.includes('jwt expired')) {
      console.error('   → Token has expired, please login again');
    }
    process.exit(1);
  }
}

debugAuth();
