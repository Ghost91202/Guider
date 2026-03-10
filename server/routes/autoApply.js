const express = require('express');
const { verifyToken } = require('../middleware/auth');
const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

const router = express.Router();

// Get auto-apply settings for candidate
router.get('/auto-apply-settings', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    res.json({
      settings: user.autoApplySettings || {
        autoApplyEnabled: false,
        minMatchScore: 75,
        maxApplicationsPerDay: 5,
        maxApplicationsPerWeek: 20,
        avoidReapplyDays: 30,
        ignoreManualQuestionJobs: true,
        respectSalaryExpectation: false,
        salaryExpectation: 0,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save auto-apply settings
router.post('/auto-apply-settings', verifyToken, async (req, res) => {
  try {
    const { settings } = req.body;
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    user.autoApplySettings = settings;
    await user.save();

    res.json({
      message: 'Auto-apply settings saved successfully',
      settings: user.autoApplySettings,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get auto-apply statistics
router.get('/auto-apply-stats', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // Get applications from the last 7 days
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const applications = await Application.find({
      applicant: req.userId,
      createdAt: { $gte: sevenDaysAgo },
      autoApplied: true,
    });

    // Get applications from the last 24 hours
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const todayApplications = applications.filter(
      (app) => new Date(app.createdAt) >= oneDayAgo
    );

    res.json({
      stats: {
        totalAutoApplied: applications.length,
        thisWeek: applications.length,
        today: todayApplications.length,
        settings: user.autoApplySettings,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Trigger manual auto-apply batch
router.post('/trigger-auto-apply', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user || user.role !== 'candidate') {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (!user.autoApplySettings || !user.autoApplySettings.autoApplyEnabled) {
      return res.status(400).json({ message: 'Auto-apply is not enabled' });
    }

    const settings = user.autoApplySettings;

    // Check daily limit
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const todayApps = await Application.countDocuments({
      applicant: req.userId,
      createdAt: { $gte: oneDayAgo },
      autoApplied: true,
    });

    if (todayApps >= settings.maxApplicationsPerDay) {
      return res.status(400).json({
        message: `Daily limit of ${settings.maxApplicationsPerDay} applications reached`,
      });
    }

    // Find eligible jobs
    const availableJobs = await Job.find({
      location: user.location || { $exists: true },
    })
      .limit(50);

    const { calculateJobCompatibility } = require('../utils/jobCompatibility');
    const appliedJobs = new Set();
    const appliedCount = { today: todayApps, week: 0 };

    // Get jobs already applied to in avoid period
    const avoidDate = new Date(Date.now() - settings.avoidReapplyDays * 24 * 60 * 60 * 1000);
    const recentApps = await Application.find({
      applicant: req.userId,
      createdAt: { $gte: avoidDate },
    });

    const appliedToCompanies = new Set(recentApps.map((app) => app.job?.toString()));

    for (const job of availableJobs) {
      // Check if already applied
      if (appliedToCompanies.has(job._id.toString())) {
        continue;
      }

      // Check daily limit again
      if (appliedCount.today >= settings.maxApplicationsPerDay) {
        break;
      }

      // Check compatibility score
      const compat = calculateJobCompatibility(user, job);
      if (compat.overallScore < settings.minMatchScore) {
        continue;
      }

      // Check salary if required
      if (settings.respectSalaryExpectation && job.salary) {
        // Simple salary check (assumes salary is like "50000-70000")
        const salaryRange = job.salary.match(/\d+/g);
        if (salaryRange && parseInt(salaryRange[0]) < settings.salaryExpectation) {
          continue;
        }
      }

      // Apply to job
      try {
        const application = new Application({
          applicant: req.userId,
          job: job._id,
          autoApplied: true,
          status: 'pending',
        });
        await application.save();

        appliedJobs.add(job._id.toString());
        appliedCount.today++;
      } catch (err) {
        console.error('Error applying to job:', err);
      }
    }

    res.json({
      message: `Auto-applied to ${appliedJobs.size} jobs`,
      applied: appliedJobs.size,
      stats: appliedCount,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
