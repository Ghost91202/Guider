const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function fixRecruiterRole() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/guider-db');
    console.log('Connected to MongoDB');

    // Find all users and show their roles
    const allUsers = await User.find().select('_id name email role');
    console.log('\n=== All Users in Database ===');
    allUsers.forEach(user => {
      console.log(`ID: ${user._id} | Name: ${user.name} | Email: ${user.email} | Role: ${user.role}`);
    });

    // Update first recruiter or user with recruiter in name/email
    let recruiterUser = await User.findOne({ role: 'recruiter' });
    if (!recruiterUser) {
      recruiterUser = allUsers[0]; // Get first user
    }

    if (recruiterUser) {
      console.log(`\n=== Updating User to Recruiter ===`);
      console.log(`Before: ${recruiterUser.name} (${recruiterUser.email}) - Role: ${recruiterUser.role}`);

      recruiterUser.role = 'recruiter';
      await recruiterUser.save();

      console.log(`After: ${recruiterUser.name} (${recruiterUser.email}) - Role: ${recruiterUser.role}`);
      console.log('\n✅ User role updated to recruiter successfully!');
    }

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

fixRecruiterRole();
