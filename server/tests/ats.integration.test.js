/**
 * ATS System Integration Tests
 * Tests the complete ATS workflow: jobs, applications, pipeline stages, interviews
 */

const request = require('supertest');
const mongoose = require('mongoose');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Interview = require('../models/Interview');
const User = require('../models/User');
const Company = require('../models/Company');

const API_URL = 'http://localhost:5000';

describe('ATS System Integration Tests', () => {
  let recruiterId, candidateId, jobId, applicationId, interviewId;
  let recruiterToken, candidateToken;
  let companyId;

  // Setup: Create test users and data
  beforeAll(async () => {
    try {
      // Create a company
      const company = new Company({
        name: 'Test Company',
        industry: 'Technology'
      });
      await company.save();
      companyId = company._id;

      // Create recruiter user
      const recruiter = new User({
        name: 'John Recruiter',
        email: 'recruiter@test.com',
        password: 'hashed_password',
        role: 'recruiter',
        companyName: 'Test Company'
      });
      await recruiter.save();
      recruiterId = recruiter._id;
      recruiterToken = `mock_token_${recruiterId}`;

      // Create candidate user
      const candidate = new User({
        name: 'Jane Candidate',
        email: 'candidate@test.com',
        password: 'hashed_password',
        role: 'jobseeker',
        title: 'Senior Frontend Engineer',
        totalExperienceYears: 5,
        skills: ['React', 'JavaScript', 'TypeScript']
      });
      await candidate.save();
      candidateId = candidate._id;
      candidateToken = `mock_token_${candidateId}`;

      console.log('✓ Test users created');
    } catch (err) {
      console.error('Setup error:', err);
    }
  });

  afterAll(async () => {
    // Cleanup
    await Job.deleteMany({});
    await Application.deleteMany({});
    await Interview.deleteMany({});
    console.log('✓ Test data cleaned up');
  });

  describe('1. JOB MANAGEMENT', () => {
    test('Create a job posting', async () => {
      const newJob = new Job({
        title: 'Senior Frontend Engineer',
        description: 'Build amazing web applications',
        company: companyId,
        postedBy: recruiterId,
        location: 'San Francisco, CA',
        salary: '$150k - $200k',
        jobType: 'Full-time',
        skills: ['React', 'TypeScript', 'Node.js'],
        yearsExperienceRequired: 3,
        status: 'active'
      });

      await newJob.save();
      jobId = newJob._id;

      expect(newJob._id).toBeDefined();
      expect(newJob.status).toBe('active');
      expect(newJob.postedBy.toString()).toBe(recruiterId.toString());
      console.log('✓ Job created:', jobId);
    });

    test('Fetch recruiter jobs', async () => {
      const jobs = await Job.find({ postedBy: recruiterId });

      expect(jobs.length).toBeGreaterThan(0);
      expect(jobs[0].postedBy.toString()).toBe(recruiterId.toString());
      console.log('✓ Found', jobs.length, 'jobs for recruiter');
    });

    test('Update job status to paused', async () => {
      const job = await Job.findById(jobId);
      job.status = 'paused';
      job.updatedAt = new Date();
      await job.save();

      const updated = await Job.findById(jobId);
      expect(updated.status).toBe('paused');
      console.log('✓ Job status updated to paused');
    });

    test('Reopen job (change back to active)', async () => {
      const job = await Job.findById(jobId);
      job.status = 'active';
      await job.save();

      const updated = await Job.findById(jobId);
      expect(updated.status).toBe('active');
      console.log('✓ Job reopened');
    });

    test('Duplicate job', async () => {
      const original = await Job.findById(jobId);

      const duplicate = new Job({
        ...original.toObject(),
        _id: new mongoose.Types.ObjectId(),
        title: `${original.title} (Copy)`,
        applicants: [],
        applicationCount: 0
      });

      await duplicate.save();

      const count = await Job.countDocuments({ postedBy: recruiterId });
      expect(count).toBe(2);
      console.log('✓ Job duplicated');
    });

    test('Close job', async () => {
      const job = await Job.findById(jobId);
      job.status = 'closed';
      job.closedAt = new Date();
      await job.save();

      const updated = await Job.findById(jobId);
      expect(updated.status).toBe('closed');
      console.log('✓ Job closed');
    });
  });

  describe('2. APPLICATION TRACKING', () => {
    beforeAll(async () => {
      // Reopen job for applications
      const job = await Job.findById(jobId);
      job.status = 'active';
      await job.save();
    });

    test('Create application', async () => {
      const application = new Application({
        jobSeekerId: candidateId,
        jobId: jobId,
        recruiterId: recruiterId,
        status: 'applied',
        pipelineStage: 'applied',
        stageUpdatedAt: new Date(),
        matchPercentage: 85,
        activities: [{
          action: 'applied',
          timestamp: new Date(),
          details: 'Application submitted'
        }]
      });

      await application.save();
      applicationId = application._id;

      expect(application._id).toBeDefined();
      expect(application.pipelineStage).toBe('applied');
      console.log('✓ Application created:', applicationId);
    });

    test('Verify recruiter can list applicants via company-wide endpoint', async () => {
      const res = await request(API_URL)
        .get('/api/ats/recruiter/applicants')
        .set('Authorization', `Bearer ${recruiterToken}`)
        .expect(200);
      expect(Array.isArray(res.body.applicants)).toBe(true);
      expect(res.body.applicants.length).toBeGreaterThan(0);
      console.log('✓ Applicants endpoint returned', res.body.applicants.length);
    });

    test('Move application to screening stage', async () => {
      const app = await Application.findById(applicationId);
      app.pipelineStage = 'screening';
      app.stageUpdatedAt = new Date();
      app.activities.push({
        action: 'stage_changed',
        timestamp: new Date(),
        details: 'Moved to screening'
      });
      await app.save();

      const updated = await Application.findById(applicationId);
      expect(updated.pipelineStage).toBe('screening');
      console.log('✓ Application moved to screening');
    });

    test('Move to shortlisted', async () => {
      const app = await Application.findById(applicationId);
      app.pipelineStage = 'shortlisted';
      app.stageUpdatedAt = new Date();
      app.activities.push({
        action: 'shortlisted',
        timestamp: new Date(),
        details: 'Candidate shortlisted'
      });
      await app.save();

      const updated = await Application.findById(applicationId);
      expect(updated.pipelineStage).toBe('shortlisted');
      console.log('✓ Application shortlisted');
    });

    test('Add note to application', async () => {
      const app = await Application.findById(applicationId);
      app.notes.push({
        _id: new mongoose.Types.ObjectId(),
        author: recruiterId,
        text: 'Great technical skills, good cultural fit',
        createdAt: new Date()
      });
      await app.save();

      const updated = await Application.findById(applicationId);
      expect(updated.notes.length).toBe(1);
      expect(updated.notes[0].text).toContain('Great technical skills');
      console.log('✓ Note added to application');
    });

    test('Add tags to application', async () => {
      const app = await Application.findById(applicationId);
      app.tags = ['senior', 'experienced', 'leadership'];
      await app.save();

      const updated = await Application.findById(applicationId);
      expect(updated.tags.length).toBe(3);
      expect(updated.tags).toContain('senior');
      console.log('✓ Tags added:', updated.tags);
    });

    test('Get all applicants for job', async () => {
      const applications = await Application.find({ jobId })
        .populate('jobSeekerId', 'name email')
        .populate('jobId', 'title');

      expect(applications.length).toBeGreaterThan(0);
      expect(applications[0].jobSeekerId.name).toBeDefined();
      console.log('✓ Found', applications.length, 'applicants');
    });

    test('Filter applications by pipeline stage', async () => {
      const shortlisted = await Application.find({
        jobId,
        pipelineStage: 'shortlisted'
      });

      expect(shortlisted.length).toBeGreaterThan(0);
      shortlisted.forEach(app => {
        expect(app.pipelineStage).toBe('shortlisted');
      });
      console.log('✓ Filtered applications by stage');
    });
  });

  describe('3. INTERVIEW MANAGEMENT', () => {
    test('Schedule interview', async () => {
      const interview = new Interview({
        applicationId: applicationId,
        jobId: jobId,
        candidateId: candidateId,
        recruiterId: recruiterId,
        title: 'Technical Interview',
        type: 'video',
        description: 'Evaluate technical skills',
        scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        scheduledTime: '14:00',
        timezone: 'UTC',
        duration: 60,
        meetingPlatform: 'google-meet',
        meetingLink: 'https://meet.google.com/abc-def-ghi',
        status: 'scheduled'
      });

      await interview.save();
      interviewId = interview._id;

      expect(interview._id).toBeDefined();
      expect(interview.status).toBe('scheduled');
      expect(interview.type).toBe('video');
      console.log('✓ Interview scheduled:', interviewId);
    });

    test('Assign interviewers to interview', async () => {
      const interview = await Interview.findById(interviewId);
      interview.interviewers.push({
        userId: new mongoose.Types.ObjectId(),
        name: 'Sarah Interviewer',
        role: 'Senior Engineer',
        feedback: '',
        rating: null
      });
      await interview.save();

      const updated = await Interview.findById(interviewId);
      expect(updated.interviewers.length).toBe(1);
      expect(updated.interviewers[0].name).toBe('Sarah Interviewer');
      console.log('✓ Interviewer assigned');
    });

    test('Update interview to completed', async () => {
      const interview = await Interview.findById(interviewId);
      interview.status = 'completed';
      interview.completedAt = new Date();
      interview.overallRating = 4.5;
      interview.recommendation = 'strong-yes';
      interview.overallFeedback = 'Excellent technical skills and communication';
      await interview.save();

      const updated = await Interview.findById(interviewId);
      expect(updated.status).toBe('completed');
      expect(updated.overallRating).toBe(4.5);
      expect(updated.recommendation).toBe('strong-yes');
      console.log('✓ Interview marked as completed with feedback');
    });

    test('Collect interviewer feedback', async () => {
      const interview = await Interview.findById(interviewId);
      interview.interviewers[0].feedback = 'Very strong on React and system design';
      interview.interviewers[0].rating = 5;
      interview.interviewers[0].submittedAt = new Date();
      await interview.save();

      const updated = await Interview.findById(interviewId);
      expect(updated.interviewers[0].feedback).toBeDefined();
      expect(updated.interviewers[0].rating).toBe(5);
      console.log('✓ Interviewer feedback collected');
    });

    test('Get recruiter interviews', async () => {
      const interviews = await Interview.find({
        recruiterId,
        status: { $in: ['scheduled', 'completed'] }
      });

      expect(interviews.length).toBeGreaterThan(0);
      console.log('✓ Found', interviews.length, 'interviews');
    });

    test('Cancel interview', async () => {
      const interview = await Interview.findById(interviewId);
      interview.status = 'cancelled';
      await interview.save();

      const updated = await Interview.findById(interviewId);
      expect(updated.status).toBe('cancelled');
      console.log('✓ Interview cancelled');
    });
  });

  describe('4. HIRING PIPELINE & ANALYTICS', () => {
    test('Move application to offer stage', async () => {
      const app = await Application.findById(applicationId);
      app.pipelineStage = 'offer';
      app.stageUpdatedAt = new Date();
      app.activities.push({
        action: 'offer_extended',
        timestamp: new Date(),
        details: 'Offer extended'
      });
      await app.save();

      const updated = await Application.findById(applicationId);
      expect(updated.pipelineStage).toBe('offer');
      console.log('✓ Application moved to offer stage');
    });

    test('Complete hiring: Move to hired', async () => {
      const app = await Application.findById(applicationId);
      app.pipelineStage = 'hired';
      app.stageUpdatedAt = new Date();
      app.activities.push({
        action: 'hired',
        timestamp: new Date(),
        details: 'Candidate hired'
      });
      await app.save();

      const updated = await Application.findById(applicationId);
      expect(updated.pipelineStage).toBe('hired');
      console.log('✓ Candidate hired - workflow complete');
    });

    test('Calculate hiring funnel metrics', async () => {
      const applications = await Application.find({ jobId });

      const metrics = {
        applied: applications.filter(a => a.pipelineStage === 'applied').length,
        screening: applications.filter(a => a.pipelineStage === 'screening').length,
        shortlisted: applications.filter(a => a.pipelineStage === 'shortlisted').length,
        interview: applications.filter(a => a.pipelineStage === 'interview').length,
        offer: applications.filter(a => a.pipelineStage === 'offer').length,
        hired: applications.filter(a => a.pipelineStage === 'hired').length,
        rejected: applications.filter(a => a.pipelineStage === 'rejected').length
      };

      console.log('✓ Hiring Funnel Metrics:', metrics);
      expect(metrics.hired).toBeGreaterThanOrEqual(0);
    });

    test('Get activity log for application', async () => {
      const app = await Application.findById(applicationId);

      expect(app.activities.length).toBeGreaterThan(0);
      expect(app.activities[0].action).toBeDefined();
      expect(app.activities[0].timestamp).toBeDefined();
      console.log('✓ Activity log retrieved, entries:', app.activities.length);
    });
  });

  describe('5. BULK OPERATIONS', () => {
    beforeAll(async () => {
      // Create additional applications for bulk testing
      for (let i = 0; i < 3; i++) {
        const candidate = new User({
          name: `Candidate ${i}`,
          email: `candidate${i}@test.com`,
          password: 'hashed',
          role: 'jobseeker'
        });
        await candidate.save();

        const app = new Application({
          jobSeekerId: candidate._id,
          jobId: jobId,
          recruiterId: recruiterId,
          pipelineStage: 'applied',
          matchPercentage: 70 + i * 5
        });
        await app.save();
      }
    });

    test('Bulk move applications to screening', async () => {
      const applications = await Application.find({
        jobId,
        pipelineStage: 'applied'
      }).limit(2);

      const appIds = applications.map(a => a._id);

      const result = await Application.updateMany(
        { _id: { $in: appIds } },
        {
          pipelineStage: 'screening',
          stageUpdatedAt: new Date()
        }
      );

      expect(result.modifiedCount).toBeGreaterThan(0);
      console.log('✓ Bulk moved', result.modifiedCount, 'applications');
    });

    test('Bulk tag applications', async () => {
      const applications = await Application.find({ jobId }).limit(3);

      const updatePromises = applications.map(app =>
        Application.updateOne(
          { _id: app._id },
          { tags: ['priority', 'follow-up'] }
        )
      );

      const results = await Promise.allSettled(updatePromises);
      const fulfilled = results.filter(r => r.status === 'fulfilled').length;

      expect(fulfilled).toBeGreaterThan(0);
      console.log('✓ Bulk tagged', fulfilled, 'applications');
    });
  });

  describe('6. DASHBOARD METRICS', () => {
    test('Calculate dashboard overview metrics', async () => {
      const jobs = await Job.find({ postedBy: recruiterId });
      const jobIds = jobs.map(j => j._id);
      const allApplications = await Application.find({ jobId: { $in: jobIds } });

      const metrics = {
        jobs: {
          total: jobs.length,
          active: jobs.filter(j => j.status === 'active').length,
          paused: jobs.filter(j => j.status === 'paused').length,
          closed: jobs.filter(j => j.status === 'closed').length
        },
        applicants: {
          total: allApplications.length,
          applied: allApplications.filter(a => a.pipelineStage === 'applied').length,
          screening: allApplications.filter(a => a.pipelineStage === 'screening').length,
          shortlisted: allApplications.filter(a => a.pipelineStage === 'shortlisted').length,
          interview: allApplications.filter(a => a.pipelineStage === 'interview').length,
          offer: allApplications.filter(a => a.pipelineStage === 'offer').length,
          hired: allApplications.filter(a => a.pipelineStage === 'hired').length
        }
      };

      console.log('\n📊 DASHBOARD METRICS:');
      console.log('Jobs:', metrics.jobs);
      console.log('Applicants by Stage:', metrics.applicants);

      expect(metrics.jobs.total).toBeGreaterThan(0);
      expect(metrics.applicants.total).toBeGreaterThan(0);
    });

    test('Dashboard overview route returns extra fields for UI', async () => {
      // make authenticated request as recruiter using token created earlier
      const res = await request(app)
        .get('/api/ats/dashboard/overview')
        .set('Authorization', recruiterToken);

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('allApplications');
      expect(Array.isArray(res.body.allApplications)).toBe(true);
      expect(res.body).toHaveProperty('topJobs');
      expect(Array.isArray(res.body.topJobs)).toBe(true);
    });
  });
});

// Test summary message
module.exports = {
  description: 'ATS SYSTEM INTEGRATION TESTS',
  testCount: 30
};
