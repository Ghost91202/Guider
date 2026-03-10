const axios = require('axios');
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Interview = require('./models/Interview');
const Application = require('./models/Application');
const Job = require('./models/Job');

const testInterviewCancelation = async () => {
  try {
    // Connect to DB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider');
    console.log('✅ Connected to MongoDB');

    // Get a recruiter
    const recruiter = await User.findOne({ role: 'recruiter' });
    if (!recruiter) {
      console.log('❌ No recruiter found in DB');
      return;
    }
    console.log(`\n📋 Recruiter found: ${recruiter.name} (${recruiter._id})`);

    // Get a candidate
    const candidate = await User.findOne({ role: 'jobseeker' });
    if (!candidate) {
      console.log('❌ No candidate found in DB');
      return;
    }
    console.log(`📋 Candidate found: ${candidate.name} (${candidate._id})`);

    // Get an application
    const application = await Application.findOne({ jobSeekerId: candidate._id });
    if (!application) {
      console.log('❌ No application found for this candidate');
      return;
    }
    console.log(`📋 Application found: ${application._id}`);

    // Get a job
    const job = await Job.findById(application.jobId);
    if (!job) {
      console.log('❌ No job found');
      return;
    }
    console.log(`📋 Job found: ${job.title}`);

    // Create an interview
    const interview = new Interview({
      applicationId: application._id,
      jobId: application.jobId,
      candidateId: candidate._id,
      recruiterId: recruiter._id,
      title: `${job.title} Interview`,
      type: 'phone',
      description: 'Phone interview',
      scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      scheduledTime: '14:00',
      timezone: 'UTC',
      status: 'scheduled'
    });

    await interview.save();
    console.log(`\n✅ Interview created: ${interview._id}`);
    console.log(`   - Recruiter ID: ${interview.recruiterId}`);
    console.log(`   - Candidate ID: ${interview.candidateId}`);

    // Generate JWT token
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { id: recruiter._id },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );
    console.log(`\n🔐 Token generated for recruiter`);

    // Try to cancel the interview
    console.log(`\n📡 Attempting to cancel interview...`);
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/ats/recruiter/interview/${interview._id}/cancel`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          data: {
            cancellationReason: 'Test cancellation'
          }
        }
      );
      console.log('✅ SUCCESS! Interview cancelled');
      console.log('Response:', response.data);
    } catch (error) {
      console.log('❌ FAILED! Error response:');
      console.log(`   Status: ${error.response?.status}`);
      console.log(`   Message: ${error.response?.data?.message}`);
      console.log(`   Full error:`, error.response?.data);
    }

    // Clean up - delete test interview
    await Interview.deleteOne({ _id: interview._id });
    console.log('\n🧹 Test interview deleted');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
  }
};

testInterviewCancelation();
