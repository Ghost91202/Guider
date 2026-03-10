/**
 * ATS Seed Data
 * Creates sample jobs, applications, and interviews for testing
 */

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Company = require('./models/Company');
const Job = require('./models/Job');
const Application = require('./models/Application');
const Interview = require('./models/Interview');

// Sample data
const sampleRecruiter = {
  email: 'recruiter@company.com',
  password: 'password123', // Should be hashed in production
  name: 'John Recruiter',
  role: 'recruiter',
  phone: '555-0100'
};

const sampleCandidate = {
  email: 'candidate@email.com',
  password: 'password123',
  name: 'Jane Developer',
  role: 'job_seeker',
  phone: '555-0101'
};

const sampleCompany = {
  name: 'Tech Corp',
  industry: 'Technology',
  website: 'https://techcorp.com',
  employees: 500
};

const sampleJobs = [
  {
    title: 'Senior React Developer',
    description: 'We are looking for an experienced React developer.',
    location: 'San Francisco, CA',
    salary_range: { min: 120000, max: 160000 },
    job_type: 'Full-time',
    status: 'active',
    skills_required: ['React', 'JavaScript', 'CSS'],
    department: 'Engineering',
    reportingTo: 'Tech Lead',
    hiringPriority: 'high'
  },
  {
    title: 'Product Manager',
    description: 'We are hiring a Product Manager to lead our products.',
    location: 'New York, NY',
    salary_range: { min: 130000, max: 180000 },
    job_type: 'Full-time',
    status: 'active',
    skills_required: ['Product Strategy', 'Analytics', 'Leadership'],
    department: 'Product',
    reportingTo: 'VP Product',
    hiringPriority: 'high'
  },
  {
    title: 'UX Designer',
    description: 'Join our design team to create amazing user experiences.',
    location: 'Remote',
    salary_range: { min: 100000, max: 140000 },
    job_type: 'Full-time',
    status: 'draft',
    skills_required: ['Figma', 'User Research', 'Prototyping'],
    department: 'Design',
    reportingTo: 'Design Director',
    hiringPriority: 'medium'
  }
];

async function seedDatabase() {
  try {
    // Connect to database
    const dbUrl = process.env.MONGODB_URI || 'mongodb://localhost:27017/guider';
    await mongoose.connect(dbUrl);
    console.log('✅ Connected to database');

    // Clear existing test data
    console.log('\n🗑️  Clearing existing test data...');
    await User.deleteMany({
      email: { $in: ['recruiter@company.com', 'candidate@email.com'] }
    });
    await Company.deleteMany({ name: 'Tech Corp' });
    console.log('Cleared');

    // Create company
    console.log('\n🏢 Creating sample company...');
    const company = await Company.create(sampleCompany);
    console.log(`Created: ${company.name}`);

    // Create recruiter
    console.log('\n👨‍💼 Creating sample recruiter...');
    const recruiter = await User.create({
      ...sampleRecruiter,
      company: company._id
    });
    console.log(`Created: ${recruiter.name} (${recruiter.email})`);

    // Create candidate
    console.log('\n👩‍💻 Creating sample candidate...');
    const candidate = await User.create(sampleCandidate);
    console.log(`Created: ${candidate.name} (${candidate.email})`);

    // Create jobs
    console.log('\n📋 Creating sample jobs...');
    const jobs = [];
    for (const jobData of sampleJobs) {
      const job = await Job.create({
        ...jobData,
        companyId: company._id,
        postedBy: recruiter._id
      });
      jobs.push(job);
      console.log(`  • ${job.title}`);
    }

    // Create applications
    console.log('\n📝 Creating sample applications...');
    const applications = [];
    const stages = ['applied', 'screening', 'shortlisted', 'interview', 'offer', 'hired', 'rejected'];

    for (let i = 0; i < 3; i++) {
      for (const job of jobs) {
        const application = await Application.create({
          jobId: job._id,
          jobSeekerId: candidate._id,
          pipelineStage: stages[i],
          notes: [
            { author: recruiter._id, text: `Initial screening for ${job.title}`, createdAt: new Date() }
          ],
          tags: ['promising', 'fast-responder'],
          qualityScore: 85 + Math.random() * 15,
          matchPercentage: 75 + Math.random() * 25
        });
        applications.push(application);
        console.log(`  • ${candidate.name} → ${job.title} (${application.pipelineStage})`);
      }
    }

    // Create interviews
    console.log('\n🎥 Creating sample interviews...');
    for (let i = 0; i < 2; i++) {
      const interview = await Interview.create({
        applicationId: applications[i]._id,
        jobId: jobs[0]._id,
        candidateId: candidate._id,
        recruiterId: recruiter._id,
        title: `${['Phone Screen', 'Technical Interview', 'Final Round'][i]}`,
        type: ['phone', 'technical', 'panel'][i],
        scheduledDate: new Date(Date.now() + (i + 1) * 24 * 60 * 60 * 1000),
        scheduledTime: '10:00',
        duration: 60,
        timezone: 'America/New_York',
        status: 'scheduled'
      });
      console.log(`  • ${interview.title} - ${interview.scheduledDate.toLocaleDateString()}`);
    }

    // Update job stats
    console.log('\n📊 Updating job statistics...');
    for (const job of jobs) {
      const appCount = await Application.countDocuments({ jobId: job._id });
      const shortlisted = await Application.countDocuments({ jobId: job._id, pipelineStage: 'shortlisted' });
      const interviewed = await Application.countDocuments({ jobId: job._id, pipelineStage: 'interview' });
      const hired = await Application.countDocuments({ jobId: job._id, pipelineStage: 'hired' });

      await Job.findByIdAndUpdate(job._id, {
        applicationCount: appCount,
        shortlistedCount: shortlisted,
        interviewCount: interviewed,
        hiredCount: hired
      });
    }
    console.log('Updated');

    // Summary
    console.log('\n╔══════════════════════════════════════════╗');
    console.log('║       ✅ ATS Seed Data Created          ║');
    console.log('╚══════════════════════════════════════════╝\n');
    console.log('Recruiter Credentials:');
    console.log(`  Email: ${recruiter.email}`);
    console.log(`  Password: ${sampleRecruiter.password}`);
    console.log(`\nCandidate: ${candidate.name}`);
    console.log(`\nJobs Created: ${jobs.length}`);
    console.log(`Applications: ${applications.length}`);
    console.log(`Interviews: 2\n`);

    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding database:', err.message);
    process.exit(1);
  }
}

// Run seed
seedDatabase();
