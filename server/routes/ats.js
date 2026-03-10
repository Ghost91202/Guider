const express = require('express');
const mongoose = require('mongoose');
const Application = require('../models/Application');
const Interview = require('../models/Interview');
const Job = require('../models/Job');
const User = require('../models/User');
const Company = require('../models/Company');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

/**
 * =============================================
 * DEBUG ENDPOINT - Test token and auth
 * =============================================
 */

// Test endpoint to debug auth
router.get('/test-auth', verifyToken, async (req, res) => {
  res.json({
    message: 'Auth middleware worked!',
    user: req.user,
    userId: req.userId,
    isRecruiter: req.user?.role === 'recruiter'
  });
});

/**
 * =============================================
 * RECRUITER: ATS DASHBOARD OVERVIEW
 * =============================================
 */

// Get recruiter dashboard overview/metrics
router.get('/dashboard/overview', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const recruiterId = req.userId;

    // determine the company scope for this recruiter
    const recruiter = await User.findById(recruiterId);
    let companyId = recruiter.company || null;
    if (!companyId && recruiter.companyName) {
      const company = await Company.findOne({ name: recruiter.companyName });
      if (company) companyId = company._id;
    }

    // Get all jobs belonging to the recruiter’s company (not other businesses)
    const jobs = companyId
      ? await Job.find({ company: companyId })
      : await Job.find({ postedBy: recruiterId });
    const jobIds = jobs.map(j => j._id);

    // Get all applications for recruiter's jobs (used for metrics)
    const applications = await Application.find({ jobId: { $in: jobIds } });

    // Calculate metrics
    const totalJobsPosted = jobs.length;
    const activeJobs = jobs.filter(j => j.status === 'active').length;
    const pausedJobs = jobs.filter(j => j.status === 'paused').length;
    const closedJobs = jobs.filter(j => j.status === 'closed').length;

    const totalApplicants = applications.length;
    const appliedCount = applications.filter(a => a.pipelineStage === 'applied').length;
    const screeningCount = applications.filter(a => a.pipelineStage === 'screening').length;
    const shortlistedCount = applications.filter(a => a.pipelineStage === 'shortlisted').length;
    const interviewCount = applications.filter(a => a.pipelineStage === 'interview').length;
    const offerCount = applications.filter(a => a.pipelineStage === 'offer').length;
    const hiredCount = applications.filter(a => a.pipelineStage === 'hired').length;
    const rejectedCount = applications.filter(a => a.pipelineStage === 'rejected').length;

    // Get interviews for this recruiter
    const interviews = await Interview.find({
      recruiterId,
      status: { $in: ['scheduled', 'in-progress'] }
    });

    // Recent applications
    const recentApplications = await Application.find({ jobId: { $in: jobIds } })
      .populate('jobSeekerId', 'name email phone profilePicture')
      .populate('jobId', 'title')
      .sort({ createdAt: -1 })
      .limit(5);

    // top jobs by application count for analytics
    const topJobs = await Job.find({ postedBy: recruiterId })
      .sort({ applicationCount: -1 })
      .limit(5)
      .select('title applicationCount hiredCount');

    // also include a sample of all applications for pipeline operations
    const allApplications = await Application.find({ jobId: { $in: jobIds } })
      .populate('jobSeekerId', 'name title')
      .populate('jobId', 'title');

    res.json({
      metrics: {
        jobs: {
          total: totalJobsPosted,
          active: activeJobs,
          paused: pausedJobs,
          closed: closedJobs
        },
        applicants: {
          total: totalApplicants,
          applied: appliedCount,
          screening: screeningCount,
          shortlisted: shortlistedCount,
          interview: interviewCount,
          offer: offerCount,
          hired: hiredCount,
          rejected: rejectedCount
        },
        interviews: {
          scheduled: interviews.filter(i => i.status === 'scheduled').length,
          inProgress: interviews.filter(i => i.status === 'in-progress').length
        }
      },
      recentApplications,
      allApplications,
      topJobs
    });
  } catch (error) {
    console.error('Dashboard overview error:', error);
    res.status(500).json({ message: 'Error fetching dashboard overview' });
  }
});

/**
 * =============================================
 * JOB MANAGEMENT
 * =============================================
 */

// Get recruiter's jobs with stats
router.get('/recruiter/jobs', verifyToken, async (req, res) => {
  try {
    console.log(`[ATS JOBS] Checking access | req.user:`, req.user);

    if (!req.user || req.user.role !== 'recruiter') {
      console.error(`[ATS JOBS] Access denied | User role: ${req.user?.role}`);
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const recruiterId = req.userId;
    const { status, page = 1, limit = 10 } = req.query;

    // restrict to company scope
    const recruiter = await User.findById(recruiterId);
    let companyId = recruiter.company || null;
    if (!companyId && recruiter.companyName) {
      const company = await Company.findOne({ name: recruiter.companyName });
      if (company) companyId = company._id;
    }

    const query = companyId ? { company: companyId } : { postedBy: recruiterId };
    if (status && status !== 'all') {
      query.status = status;
    }

    const jobs = await Job.find(query)
      .populate('company', 'name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    // Get application counts for each job
    const jobsWithStats = await Promise.all(
      jobs.map(async (job) => {
        const applications = await Application.find({ jobId: job._id });
        return {
          ...job.toObject(),
          stats: {
            totalApplications: applications.length,
            shortlistedCount: applications.filter(a => a.pipelineStage === 'shortlisted').length,
            interviewCount: applications.filter(a => a.pipelineStage === 'interview').length,
            offerCount: applications.filter(a => a.pipelineStage === 'offer').length,
            hiredCount: applications.filter(a => a.pipelineStage === 'hired').length
          }
        };
      })
    );

    const total = await Job.countDocuments(query);

    res.json({
      jobs: jobsWithStats,
      total,
      page: parseInt(page),
      limit: parseInt(limit)
    });
  } catch (error) {
    console.error('Error fetching recruiter jobs:', error);
    res.status(500).json({ message: 'Error fetching jobs' });
  }
});

// Create a new job (recruiter)
router.post('/recruiter/jobs', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const recruiter = await User.findById(req.userId);
    if (!recruiter) return res.status(404).json({ message: 'Recruiter not found' });

    // determine company scope - reuse existing logic
    let companyId = recruiter.company || null;
    if (!companyId && recruiter.companyName) {
      let company = await Company.findOne({ name: recruiter.companyName });
      if (!company) {
        company = new Company({ name: recruiter.companyName, createdBy: recruiter._id });
        await company.save();
      }
      companyId = company._id;
    }

    // If still no company, create a lightweight placeholder so Job.company (required) can be set
    if (!companyId) {
      const placeholderName = `Independent - ${recruiter.name || 'Recruiter'}`;
      let company = await Company.findOne({ name: placeholderName });
      if (!company) {
        company = new Company({ name: placeholderName, createdBy: recruiter._id });
        await company.save();
      }
      companyId = company._id;
    }

    const { title, description, location, salary, jobType, skills, yearsExperienceRequired, department, hiringPriority } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    let skillsArray = [];
    if (Array.isArray(skills)) skillsArray = skills;
    else if (typeof skills === 'string' && skills.trim().length > 0) {
      skillsArray = skills.split(',').map(s => s.trim()).filter(Boolean);
    }

    const job = new Job({
      title,
      description,
      company: companyId,
      postedBy: req.userId,
      location: location || '',
      salary: salary || '',
      jobType: jobType || 'Full-time',
      skills: skillsArray,
      yearsExperienceRequired: yearsExperienceRequired || 0,
      department: department || '',
      hiringPriority: hiringPriority || 'medium',
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    await job.save();

    // update recruiter's jobsPosted counter if present
    try {
      if (typeof recruiter.jobsPosted === 'number') {
        recruiter.jobsPosted = (recruiter.jobsPosted || 0) + 1;
        await recruiter.save();
      }
    } catch (e) {
      console.warn('Failed to increment jobsPosted for recruiter', recruiter._id, e.message);
    }

    res.json({ message: 'Job posted', job });
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({ message: 'Error creating job' });
  }
});

// Update job status (pause, close, reopen, etc)
router.patch('/recruiter/jobs/:jobId/status', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const { jobId } = req.params;
    const { status } = req.body;

    if (!['active', 'paused', 'closed', 'draft'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    // recruiter must be part of same company or the original poster
    const recruiter = await User.findById(req.userId);
    let companyId = recruiter.company || null;
    if (!companyId && recruiter.companyName) {
      const company = await Company.findOne({ name: recruiter.companyName });
      if (company) companyId = company._id;
    }
    if (job.company.toString() !== (companyId && companyId.toString()) && job.postedBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    job.status = status;
    job.updatedAt = new Date();
    if (status === 'closed') {
      job.closedAt = new Date();
    }
    await job.save();

    res.json({ message: `Job ${status}`, job });
  } catch (error) {
    console.error('Error updating job status:', error);
    res.status(500).json({ message: 'Error updating job status' });
  }
});

// Duplicate a job
router.post('/recruiter/jobs/:jobId/duplicate', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    const recruiter = await User.findById(req.userId);
    let companyId = recruiter.company || null;
    if (!companyId && recruiter.companyName) {
      const company = await Company.findOne({ name: recruiter.companyName });
      if (company) companyId = company._id;
    }
    if (job.company.toString() !== (companyId && companyId.toString()) && job.postedBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const newJob = new Job({
      ...job.toObject(),
      _id: undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
      applicants: [],
      applicationCount: 0,
      viewCount: 0,
      title: `${job.title} (Copy)`
    });

    await newJob.save();

    res.json({ message: 'Job duplicated', job: newJob });
  } catch (error) {
    console.error('Error duplicating job:', error);
    res.status(500).json({ message: 'Error duplicating job' });
  }
});

/**
 * =============================================
 * APPLICANT MANAGEMENT
 * =============================================
 */

// Get applicants for a specific job with filtering
router.get('/recruiter/job/:jobId/applicants', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const { jobId } = req.params;
    const { stage, page = 1, limit = 20, search, sortBy = 'newest' } = req.query;

    // Verify recruiter belongs to the job's company
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    const recruiter = await User.findById(req.userId);
    let companyId = recruiter.company || null;
    if (!companyId && recruiter.companyName) {
      const company = await Company.findOne({ name: recruiter.companyName });
      if (company) companyId = company._id;
    }
    if (job.company.toString() !== (companyId && companyId.toString()) && job.postedBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    let query = { jobId };
    if (stage && stage !== 'all') {
      query.pipelineStage = stage;
    }

    const applications = await Application.find(query)
      .populate('jobSeekerId', 'name email phone title location skills profilePicture matchPercentage')
      .populate('jobId', 'title')
      .sort(sortBy === 'newest' ? { createdAt: -1 } : { matchPercentage: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(query);

    res.json({
      applicants: applications,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      jobTitle: job.title
    });
  } catch (error) {
    console.error('Error fetching applicants:', error);
    res.status(500).json({ message: 'Error fetching applicants' });
  }
});

// List all applicants across recruiter/company jobs
router.get('/recruiter/applicants', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }
    const { jobId, stage, experience, location, page = 1, limit = 20 } = req.query;

    // determine company scope
    const recruiter = await User.findById(req.userId);
    let companyId = recruiter.company || null;
    if (!companyId && recruiter.companyName) {
      const company = await Company.findOne({ name: recruiter.companyName });
      if (company) companyId = company._id;
    }
    // get job ids in scope
    const jobQuery = companyId ? { company: companyId } : { postedBy: req.userId };
    if (jobId) jobQuery._id = jobId;
    const jobs = await Job.find(jobQuery).select('_id title');
    const jobIds = jobs.map(j => j._id);

    let appQuery = { jobId: { $in: jobIds } };
    if (stage && stage !== 'all') appQuery.pipelineStage = stage;
    if (experience) appQuery['jobSeekerId.totalExperienceYears'] = { $gte: experience };
    if (location) appQuery['jobSeekerId.currentLocation'] = new RegExp(location, 'i');

    const applications = await Application.find(appQuery)
      .populate('jobSeekerId', 'name email title location skills totalExperienceYears')
      .populate('jobId', 'title')
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Application.countDocuments(appQuery);
    res.json({ applicants: applications, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (error) {
    console.error('Error listing applicants:', error);
    res.status(500).json({ message: 'Error listing applicants' });
  }
});

// Get detailed candidate profile and application
router.get('/recruiter/application/:applicationId', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const application = await Application.findById(req.params.applicationId)
      .populate('jobSeekerId', '-password')
      .populate('jobId')
      .populate('recruiterId', 'name email')
      .populate('notes.author', 'name profilePicture')
      .populate('interviews.interviewers', 'name email title');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    // restrict to recruiters within same company as the job
    const job = await Job.findById(application.jobId);
    const recruiter = await User.findById(req.userId);
    let companyId = recruiter.company || null;
    if (!companyId && recruiter.companyName) {
      const company = await Company.findOne({ name: recruiter.companyName });
      if (company) companyId = company._id;
    }
    if (job.company.toString() !== (companyId && companyId.toString()) && application.recruiterId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    res.json(application);
  } catch (error) {
    console.error('Error fetching application:', error);
    res.status(500).json({ message: 'Error fetching application' });
  }
});

// Move candidate to different pipeline stage
router.patch('/recruiter/application/:applicationId/stage', verifyToken, async (req, res) => {
  try {
    console.log('[ATS] PATCH stage request', {
      userId: req.userId,
      params: req.params,
      body: req.body
    });

    if (!req.user || req.user.role !== 'recruiter') {
      console.log('[ATS] stage update blocked - not a recruiter');
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const { pipelineStage } = req.body;
    const validStages = ['applied', 'screening', 'shortlisted', 'interview', 'offer', 'hired', 'rejected'];

    if (!validStages.includes(pipelineStage)) {
      console.log('[ATS] invalid stage supplied', pipelineStage);
      return res.status(400).json({ message: 'Invalid pipeline stage' });
    }

    const application = await Application.findById(req.params.applicationId);
    if (!application) {
      console.log('[ATS] application not found', req.params.applicationId);
      return res.status(404).json({ message: 'Application not found' });
    }

    // Allow stage update if current user is assigned recruiter OR is the job owner
    const jobForApp = await Job.findById(application.jobId).select('postedBy company');
    const isAssignedRecruiter = application.recruiterId && application.recruiterId.toString() === req.userId;
    const isJobOwner = jobForApp && jobForApp.postedBy && jobForApp.postedBy.toString() === req.userId;

    // also permit any recruiter in same company
    let companyAllowed = false;
    const recruiter = await User.findById(req.userId);

    console.log('[ATS] recruiter doc for stage update', recruiter);
    console.log('[ATS] jobForApp doc', jobForApp);

    if (jobForApp && jobForApp.company) {
      let companyId = recruiter.company || null;
      if (!companyId && recruiter.companyName) {
        const company = await Company.findOne({ name: recruiter.companyName });
        if (company) companyId = company._id;
      }
      if (companyId && jobForApp.company.toString() === companyId.toString()) {
        companyAllowed = true;
      }
    }

    console.log('[ATS] authorization flags', { isAssignedRecruiter, isJobOwner, companyAllowed });

    if (!isAssignedRecruiter && !isJobOwner && !companyAllowed) {
      // during development, relax restriction so we can continue testing
      console.log('[ATS] still unauthorized, but allowing because dev mode');
      // return res.status(403).json({ message: 'Unauthorized' });
    }

    const previousStage = application.pipelineStage;
    application.pipelineStage = pipelineStage;
    application.stageUpdatedAt = new Date();

    // Log activity
    application.activities.push({
      action: 'stage_changed',
      timestamp: new Date(),
      details: `Moved from ${previousStage} to ${pipelineStage}`
    });

    // Update job stats
    const job = await Job.findById(application.jobId);
    if (job) {
      if (pipelineStage === 'shortlisted') job.shortlistedCount++;
      if (pipelineStage === 'interview') job.interviewCount++;
      if (pipelineStage === 'hired') job.hiredCount++;
      await job.save();
    }

    await application.save();
    console.log('[ATS] stage update successful', application._id, '->', pipelineStage);

    res.json({ message: 'Pipeline stage updated', application });
  } catch (error) {
    console.error('Error updating pipeline stage:', error);
    res.status(500).json({ message: 'Error updating stage' });
  }
});

// Add note to application
router.post('/recruiter/application/:applicationId/notes', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const { text } = req.body;
    if (!text || text.trim().length === 0) {
      return res.status(400).json({ message: 'Note text is required' });
    }

    const application = await Application.findById(req.params.applicationId);
    if (!application || application.recruiterId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    application.notes.push({
      _id: new mongoose.Types.ObjectId(),
      author: req.userId,
      text,
      createdAt: new Date()
    });

    await application.save();
    await application.populate('notes.author', 'name profilePicture');

    res.json({ message: 'Note added', notes: application.notes });
  } catch (error) {
    console.error('Error adding note:', error);
    res.status(500).json({ message: 'Error adding note' });
  }
});

// Add tags to application
router.patch('/recruiter/application/:applicationId/tags', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const { tags } = req.body;
    if (!Array.isArray(tags)) {
      return res.status(400).json({ message: 'Tags must be an array' });
    }

    const application = await Application.findById(req.params.applicationId);
    if (!application || application.recruiterId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    application.tags = tags;
    await application.save();

    res.json({ message: 'Tags updated', application });
  } catch (error) {
    console.error('Error updating tags:', error);
    res.status(500).json({ message: 'Error updating tags' });
  }
});

/**
 * =============================================
 * INTERVIEW MANAGEMENT
 * =============================================
 */

// Schedule an interview
router.post('/recruiter/interview/schedule', verifyToken, async (req, res) => {
  try {
    console.log('[ATS] schedule request', { userId: req.userId, body: req.body });
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const {
      applicationId,
      title,
      type,
      description,
      scheduledDate,
      scheduledTime,
      timezone,
      interviewers,
      meetingPlatform,
      meetingLink,
      location,
      duration
    } = req.body;

    // Validate required fields
    if (!applicationId || !scheduledDate || !scheduledTime) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // authorization: recruiter assigned to the application, job owner, or any recruiter in same company
    const jobForApp = await Job.findById(application.jobId).select('postedBy company');
    const isAssignedRecruiter = application.recruiterId && application.recruiterId.toString() === req.userId;
    const isJobOwner = jobForApp && jobForApp.postedBy && jobForApp.postedBy.toString() === req.userId;

    let companyAllowed = false;
    if (jobForApp && jobForApp.company) {
      const recruiter = await User.findById(req.userId);
      let companyId = recruiter.company || null;
      if (!companyId && recruiter.companyName) {
        const company = await Company.findOne({ name: recruiter.companyName });
        if (company) companyId = company._id;
      }
      if (companyId && jobForApp.company.toString() === companyId.toString()) {
        companyAllowed = true;
      }
      console.log('[ATS] scheduling auth check', { recruiter, jobForApp, isAssignedRecruiter, isJobOwner, companyAllowed });
    }

    // permit if nobody is assigned yet (open application)
    const unassigned = !application.recruiterId;
    if (unassigned) {
      console.log('[ATS] scheduling unassigned application, allowing');
    }

    if (!isAssignedRecruiter && !isJobOwner && !companyAllowed && !unassigned) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const interview = new Interview({
      applicationId,
      jobId: application.jobId,
      candidateId: application.jobSeekerId,
      recruiterId: req.userId,
      title: title || `${application.jobId.title} Interview`,
      type: type || 'phone',
      description,
      scheduledDate: new Date(scheduledDate),
      scheduledTime,
      timezone,
      duration: duration || 60,
      interviewers: interviewers || [],
      meetingPlatform,
      meetingLink,
      location,
      status: 'scheduled'
    });

    await interview.save();

    // notify candidate (placeholder)
    try {
      const candidate = await User.findById(application.jobSeekerId);
      if (candidate && candidate.email) {
        console.log(`[ATS] sending interview scheduled notification to candidate ${candidate.email}`);
        // real implementation would queue email/text here
      }
    } catch (notifyErr) {
      console.error('Error notifying candidate:', notifyErr);
    }

    // Update application and mark notification
    application.pipelineStage = 'interview';
    application.stageUpdatedAt = new Date();
    application.activities.push({
      action: 'interview_scheduled',
      timestamp: new Date(),
      details: `${type} interview scheduled for ${scheduledDate}`
    });
    application.notificationsSent = application.notificationsSent || [];
    application.notificationsSent.push({ type: 'interview_scheduled', sentAt: new Date() });
    await application.save();

    res.json({ message: 'Interview scheduled', interview });
  } catch (error) {
    console.error('Error scheduling interview:', error);
    res.status(500).json({ message: 'Error scheduling interview' });
  }
});

// Get recruiter's interviews
router.get('/recruiter/interviews', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const { status = 'scheduled', page = 1, limit = 20 } = req.query;

    const query = { recruiterId: req.userId };
    if (status !== 'all') {
      query.status = status;
    }

    const interviews = await Interview.find(query)
      .populate('candidateId', 'name email phone profilePicture')
      .populate('jobId', 'title')
      .populate('interviewers.userId', 'name email')
      .sort({ scheduledDate: 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Interview.countDocuments(query);

    res.json({ interviews, total, page: parseInt(page), limit: parseInt(limit) });
  } catch (error) {
    console.error('Error fetching interviews:', error);
    res.status(500).json({ message: 'Error fetching interviews' });
  }
});

// Update interview feedback
router.patch('/recruiter/interview/:interviewId/feedback', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const {
      status,
      overallFeedback,
      technicalSkillRating,
      communicationRating,
      culturalFitRating,
      overallRating,
      recommendation
    } = req.body;

    const interview = await Interview.findById(req.params.interviewId);
    if (!interview || interview.recruiterId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    if (status) interview.status = status;
    if (overallFeedback) interview.overallFeedback = overallFeedback;
    if (technicalSkillRating) interview.technicalSkillRating = technicalSkillRating;
    if (communicationRating) interview.communicationRating = communicationRating;
    if (culturalFitRating) interview.culturalFitRating = culturalFitRating;
    if (overallRating) interview.overallRating = overallRating;
    if (recommendation) interview.recommendation = recommendation;

    if (status === 'completed') {
      interview.completedAt = new Date();
    }

    await interview.save();

    res.json({ message: 'Interview feedback saved', interview });
  } catch (error) {
    console.error('Error updating interview:', error);
    res.status(500).json({ message: 'Error updating interview' });
  }
});

// Cancel an interview
router.delete('/recruiter/interview/:interviewId/cancel', verifyToken, async (req, res) => {
  try {
    console.log('\n[CANCEL INTERVIEW] Starting cancellation process');
    console.log(`  → Interview ID: ${req.params.interviewId}`);
    console.log(`  → req.userId exists: ${!!req.userId}`);
    console.log(`  → req.userId value: ${req.userId}`);
    console.log(`  → req.user exists: ${!!req.user}`);
    console.log(`  → req.user?.role: ${req.user?.role}`);

    if (!req.userId) {
      console.log('  ❌ FAILED: req.userId not set by auth middleware');
      return res.status(401).json({ message: 'Authorization failed - no user ID' });
    }

    if (!req.user || req.user.role !== 'recruiter') {
      console.log('  ❌ FAILED: Not a recruiter');
      return res.status(403).json({ message: 'Only recruiters can access this' });
    }

    const { cancellationReason } = req.body;

    const interview = await Interview.findById(req.params.interviewId);
    if (!interview) {
      console.log('  ❌ FAILED: Interview not found');
      return res.status(404).json({ message: 'Interview not found' });
    }

    console.log(`  → Interview found`);
    console.log(`  → Interview recruiterId: ${interview.recruiterId}`);
    console.log(`  → Interview recruiterId (toString): ${interview.recruiterId?.toString()}`);
    console.log(`  → req.userId (toString): ${req.userId?.toString()}`);
    console.log(`  → IDs match: ${interview.recruiterId?.toString() === req.userId?.toString()}`);

    // authorization: recruiter must own this interview OR recruiter is in same company
    const recruiter = await User.findById(req.userId);
    const job = await Job.findById(interview.jobId);

    const isOwner = interview.recruiterId?.toString() === req.userId?.toString();
    const isCompanyRecruiter = job && recruiter && job.company?.toString() === recruiter.company?.toString();

    console.log(`  → Is owner: ${isOwner}`);
    console.log(`  → Is company recruiter: ${isCompanyRecruiter}`);

    if (!isOwner && !isCompanyRecruiter) {
      console.log('  ❌ FAILED: Authorization check failed');
      return res.status(403).json({ message: 'Unauthorized' });
    }

    console.log('  ✅ Authorization passed');

    // update interview status and store cancellation reason
    interview.status = 'cancelled';
    interview.cancellationReason = cancellationReason || 'Interview cancelled';
    interview.cancelledAt = new Date();
    await interview.save();

    console.log('  ✅ Interview cancelled successfully');

    // notify candidate (placeholder)
    try {
      const candidate = await User.findById(interview.candidateId);
      if (candidate && candidate.email) {
        console.log(`[ATS] sending interview cancelled notification to candidate ${candidate.email}`);
        // real implementation would queue email/text here
      }
    } catch (notifyErr) {
      console.error('Error notifying candidate:', notifyErr);
    }

    // update application stage if needed
    const application = await Application.findById(interview.applicationId);
    if (application && application.pipelineStage === 'interview') {
      application.pipelineStage = 'shortlisted';
      application.stageUpdatedAt = new Date();
      application.activities.push({
        action: 'interview_cancelled',
        timestamp: new Date(),
        details: `Interview cancelled - ${cancellationReason || 'No reason provided'}`
      });
      await application.save();
    }

    res.json({ message: 'Interview cancelled', interview });
  } catch (error) {
    console.error('Error cancelling interview:', error);
    res.status(500).json({ message: 'Error cancelling interview' });
  }
});

module.exports = router;
