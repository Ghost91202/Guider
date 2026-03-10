const express = require('express');
const { verifyToken } = require('../middleware/auth');
const CandidateProfile = require('../models/CandidateProfile');
const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const Notification = require('../models/Notification');
const JobMatchScore = require('../models/JobMatchScore');
const {
  calculateJobMatch,
  getMatchScore,
  saveMatchScore,
} = require('../utils/jobMatchingEngine');

const router = express.Router();

// ==================== SETTINGS ====================

// GET auto-apply settings
router.get('/settings', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });

    if (!profile) {
      return res.json({
        autoApplyEnabled: false,
        autoApplyThreshold: 75,
        autoApplyCategories: [],
        autoApplyPreferredCompanies: [],
        autoApplyBlacklist: [],
      });
    }

    res.json({
      autoApplyEnabled: profile.autoApplyEnabled || false,
      autoApplyThreshold: profile.autoApplyThreshold || 75,
      autoApplyCategories: profile.autoApplyCategories || [],
      autoApplyPreferredCompanies: profile.autoApplyPreferredCompanies || [],
      autoApplyBlacklist: profile.autoApplyBlacklist || [],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE auto-apply settings
router.put('/settings', verifyToken, async (req, res) => {
  try {
    const {
      autoApplyEnabled,
      autoApplyThreshold,
      autoApplyCategories,
      autoApplyPreferredCompanies,
      autoApplyBlacklist,
    } = req.body;

    let profile = await CandidateProfile.findOne({ userId: req.userId });

    if (!profile) {
      profile = new CandidateProfile({ userId: req.userId });
    }

    if (autoApplyEnabled !== undefined) profile.autoApplyEnabled = autoApplyEnabled;
    if (autoApplyThreshold !== undefined) profile.autoApplyThreshold = autoApplyThreshold;
    if (autoApplyCategories !== undefined) profile.autoApplyCategories = autoApplyCategories;
    if (autoApplyPreferredCompanies !== undefined) profile.autoApplyPreferredCompanies = autoApplyPreferredCompanies;
    if (autoApplyBlacklist !== undefined) profile.autoApplyBlacklist = autoApplyBlacklist;

    await profile.save();

    res.json({
      message: 'Settings updated successfully',
      settings: {
        autoApplyEnabled: profile.autoApplyEnabled,
        autoApplyThreshold: profile.autoApplyThreshold,
        autoApplyCategories: profile.autoApplyCategories,
        autoApplyPreferredCompanies: profile.autoApplyPreferredCompanies,
        autoApplyBlacklist: profile.autoApplyBlacklist,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== AUTO-APPLY EXECUTION ====================

// POST trigger auto-apply for candidate
router.post('/trigger', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });

    if (!profile || !profile.autoApplyEnabled) {
      return res.status(400).json({
        error: 'Auto-apply is not enabled or profile not found',
      });
    }

    // Build query for jobs to auto-apply to
    const query = {
      status: { $ne: 'closed' },
    };

    // Filter by categories if specified
    if (profile.autoApplyCategories && profile.autoApplyCategories.length > 0) {
      query.category = { $in: profile.autoApplyCategories };
    }

    // Exclude blacklisted companies
    if (profile.autoApplyBlacklist && profile.autoApplyBlacklist.length > 0) {
      query.companyId = { $nin: profile.autoApplyBlacklist };
    }

    // Get jobs to consider
    const jobs = await Job.find(query)
      .limit(50)
      .populate('companyId', 'name');

    let appliedCount = 0;
    const appliedJobs = [];

    for (const job of jobs) {
      // Check if already applied
      const existingApplication = await Application.findOne({
        jobId: job._id,
        applicantId: req.userId,
      });

      if (existingApplication) {
        continue;
      }

      // Calculate match score
      let match = await getMatchScore(job._id, req.userId);

      if (!match) {
        const matchData = await calculateJobMatch(profile, job);
        match = await saveMatchScore(job._id, req.userId, matchData);
      }

      // Check if meets threshold
      if (match.overallScore >= profile.autoApplyThreshold) {
        // Create application
        const application = new Application({
          jobId: job._id,
          applicantId: req.userId,
          status: 'submitted',
          appliedAt: new Date(),
          autoApplied: true,
          matchScore: match.overallScore,
        });

        await application.save();
        appliedCount++;
        appliedJobs.push({
          jobId: job._id,
          title: job.title,
          company: job.companyId?.name,
          matchScore: match.overallScore,
        });

        // Create notification
        await Notification.create({
          userId: req.userId,
          type: 'auto-applied',
          title: 'Auto-Applied to Job',
          message: `You were automatically applied to "${job.title}" at ${job.companyId?.name || 'Unknown Company'} (${match.overallScore}% match)`,
          jobId: job._id,
          applicationId: application._id,
          actionUrl: `/jobs/${job._id}`,
          data: {
            jobTitle: job.title,
            company: job.companyId?.name,
            matchScore: match.overallScore,
          },
          emailSent: profile.emailNotifications,
        });

        // Update stats
        profile.autoApplications = (profile.autoApplications || 0) + 1;
      }
    }

    profile.lastAutoApplyRun = new Date();
    await profile.save();

    res.json({
      message: `Auto-applied to ${appliedCount} job(s)`,
      appliedCount,
      appliedJobs,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== STATISTICS ====================

// GET auto-apply statistics
router.get('/stats', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });

    if (!profile) {
      return res.json({
        totalAutoApplications: 0,
        successfulInterviews: 0,
        averageMatchScore: 0,
        thisWeekApplications: 0,
        thisMonthApplications: 0,
      });
    }

    // Count applications from last 7 days
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const thisWeekApplications = await Application.countDocuments({
      applicantId: req.userId,
      autoApplied: true,
      appliedAt: { $gte: sevenDaysAgo },
    });

    // Count applications from last 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const thisMonthApplications = await Application.countDocuments({
      applicantId: req.userId,
      autoApplied: true,
      appliedAt: { $gte: thirtyDaysAgo },
    });

    // Average match score
    const avgMatchResult = await JobMatchScore.aggregate([
      { $match: { candidateId: require('mongoose').Types.ObjectId(req.userId) } },
      { $group: { _id: null, avgScore: { $avg: '$overallScore' } } },
    ]);

    const avgScore = avgMatchResult[0]?.avgScore || 0;

    res.json({
      totalAutoApplications: profile.autoApplications || 0,
      successfulApplications: profile.successfulApplications || 0,
      interviewInvites: profile.interviewInvites || 0,
      averageMatchScore: Math.round(avgScore),
      thisWeekApplications,
      thisMonthApplications,
      lastAutoApplyRun: profile.lastAutoApplyRun,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==================== AUTO-APPLY HISTORY ====================

// GET auto-apply history
router.get('/history', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const applications = await Application.find({
      applicantId: req.userId,
      autoApplied: true,
    })
      .populate('jobId', 'title locations jobType salaryRange')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ appliedAt: -1 });

    const total = await Application.countDocuments({
      applicantId: req.userId,
      autoApplied: true,
    });

    const applications_with_details = applications.map(app => {
      const match = JobMatchScore.findOne({ jobId: app.jobId, candidateId: req.userId });

      return {
        id: app._id,
        jobId: app.jobId?._id,
        jobTitle: app.jobId?.title,
        locations: app.jobId?.locations,
        jobType: app.jobId?.jobType,
        salaryRange: app.jobId?.salaryRange,
        status: app.status,
        appliedAt: app.appliedAt,
        matchScore: app.matchScore,
      };
    });

    res.json({
      applications: applications_with_details,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
