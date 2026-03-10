const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const JOB_APPLICATION_LIMIT_FREE = 10;
const { requireRole } = require('../middleware/auth');
const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const SavedJob = require('../models/SavedJob');
const JobAlert = require('../models/JobAlert');
const ActivityLog = require('../models/ActivityLog');
const CandidateNotification = require('../models/CandidateNotification');
const CandidatePreference = require('../models/CandidatePreference');
const Resume = require('../models/Resume');
const ProfileView = require('../models/ProfileView');
const { calculateProfileCompletion } = require('../utils/profileCompletion');

// ============================================
// DASHBOARD HOME - Overview Data
// ============================================

router.get('/overview', verifyToken, requireRole(['jobseeker', 'candidate']), async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Calculate profile completion dynamically
    const profileCompletion = calculateProfileCompletion(user);

    // Get stats
    const appliedJobs = await Application.countDocuments({ jobSeekerId: userId });
    const shortlistedCount = await Application.countDocuments({
      jobSeekerId: userId,
      status: 'shortlisted'
    });
    const interviewCount = await Application.countDocuments({
      jobSeekerId: userId,
      status: 'interview'
    });
    const savedJobsCount = await SavedJob.countDocuments({ candidateId: userId });
    const profileViewsCount = await ProfileView.countDocuments({
      candidateId: userId,
      viewedAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
    });
    const offersCount = await Application.countDocuments({
      jobSeekerId: userId,
      status: 'offer'
    });

    res.json({
      profileCompletion,
      appliedJobs,
      shortlistedCount,
      interviewCount,
      savedJobsCount,
      profileViewsCount,
      offersCount,
      name: user.name,
      title: user.title,
      profilePicture: user.profilePicture
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// JOB SEARCH & FILTERS
// ============================================

router.get('/jobs/search', verifyToken, async (req, res) => {
  try {
    const {
      keyword,
      location,
      salaryMin,
      salaryMax,
      jobType,
      workMode,
      industry,
      experienceLevel,
      page = 1,
      limit = 10
    } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const query = { status: 'active' };

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { skills: { $regex: keyword, $options: 'i' } }
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (jobType) {
      query.jobType = jobType;
    }

    if (industry) {
      query.industry = { $regex: industry, $options: 'i' };
    }

    const total = await Job.countDocuments(query);
    const jobs = await Job.find(query)
      .populate('company', 'name logo')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      jobs,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page)
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// SAVED JOBS
// ============================================

router.get('/saved-jobs', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const total = await SavedJob.countDocuments({ candidateId: req.userId });
    const savedJobs = await SavedJob.find({ candidateId: req.userId })
      .populate({
        path: 'jobId',
        populate: { path: 'company', select: 'name logo' }
      })
      .sort({ savedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      savedJobs: savedJobs.map(sj => ({
        ...sj._doc,
        job: sj.jobId
      })),
      total,
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/saved-jobs/:jobId', verifyToken, async (req, res) => {
  try {
    const existingSave = await SavedJob.findOne({
      candidateId: req.userId,
      jobId: req.params.jobId
    });

    if (existingSave) {
      return res.status(400).json({ message: 'Job already saved' });
    }

    const savedJob = new SavedJob({
      candidateId: req.userId,
      jobId: req.params.jobId
    });

    await savedJob.save();

    // Log activity
    await ActivityLog.create({
      userId: req.userId,
      activityType: 'job_saved',
      relatedEntity: 'job',
      relatedEntityId: req.params.jobId
    });

    res.json({ message: 'Job saved successfully', savedJob });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.delete('/saved-jobs/:jobId', verifyToken, async (req, res) => {
  try {
    await SavedJob.findOneAndDelete({
      candidateId: req.userId,
      jobId: req.params.jobId
    });

    // Log activity
    await ActivityLog.create({
      userId: req.userId,
      activityType: 'job_unsaved',
      relatedEntity: 'job',
      relatedEntityId: req.params.jobId
    });

    res.json({ message: 'Job removed from saved' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// JOB ALERTS
// ============================================

router.get('/job-alerts', verifyToken, async (req, res) => {
  try {
    const jobAlerts = await JobAlert.find({ candidateId: req.userId });
    res.json(jobAlerts);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/job-alerts', verifyToken, async (req, res) => {
  try {
    const jobAlert = new JobAlert({
      candidateId: req.userId,
      ...req.body
    });

    await jobAlert.save();

    // Log activity
    await ActivityLog.create({
      userId: req.userId,
      activityType: 'profile_updated',
      relatedEntity: 'profile',
      metadata: { sectionName: 'Job Alerts' }
    });

    res.json({ message: 'Job alert created', jobAlert });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/job-alerts/:alertId', verifyToken, async (req, res) => {
  try {
    const jobAlert = await JobAlert.findByIdAndUpdate(
      req.params.alertId,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );

    res.json({ message: 'Job alert updated', jobAlert });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.delete('/job-alerts/:alertId', verifyToken, async (req, res) => {
  try {
    await JobAlert.findByIdAndDelete(req.params.alertId);
    res.json({ message: 'Job alert deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// APPLICATIONS TRACKER
// ============================================

router.get('/applications', verifyToken, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = { jobSeekerId: req.userId };
    if (status) {
      query.status = status;
    }

    const total = await Application.countDocuments(query);
    const applications = await Application.find(query)
      .populate('jobId', 'title description location salary')
      .populate('recruiterId', 'name companyName')
      .sort({ appliedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      applications,
      total,
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// PROFILE VIEWS & RECRUITER INTERACTIONS
// ============================================

router.get('/profile-views', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const total = await ProfileView.countDocuments({ candidateId: req.userId });
    const profileViews = await ProfileView.find({ candidateId: req.userId })
      .populate('recruiterId', 'name companyName')
      .sort({ viewedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      profileViews,
      total,
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// ACTIVITY TIMELINE
// ============================================

router.get('/activity', verifyToken, async (req, res) => {
  try {
    const { limit = 20 } = req.query;

    const activities = await ActivityLog.find({ userId: req.userId })
      .populate('relatedEntityId')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// NOTIFICATIONS
// ============================================

router.get('/notifications', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, unreadOnly = false } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = { candidateId: req.userId };
    if (unreadOnly === 'true') {
      query.isRead = false;
    }

    const total = await CandidateNotification.countDocuments(query);
    const notifications = await CandidateNotification.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      notifications,
      total,
      unreadCount: await CandidateNotification.countDocuments({
        candidateId: req.userId,
        isRead: false
      })
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/notifications/:notificationId/read', verifyToken, async (req, res) => {
  try {
    const notification = await CandidateNotification.findByIdAndUpdate(
      req.params.notificationId,
      { isRead: true },
      { new: true }
    );

    res.json(notification);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/notifications/read-all', verifyToken, async (req, res) => {
  try {
    await CandidateNotification.updateMany(
      { candidateId: req.userId },
      { isRead: true }
    );

    res.json({ message: 'All notifications marked as read' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// CANDIDATE PREFERENCES
// ============================================

router.get('/preferences', verifyToken, async (req, res) => {
  try {
    let preferences = await CandidatePreference.findOne({ candidateId: req.userId });

    if (!preferences) {
      preferences = new CandidatePreference({ candidateId: req.userId });
      await preferences.save();
    }

    res.json(preferences);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/preferences', verifyToken, async (req, res) => {
  try {
    let preferences = await CandidatePreference.findOne({ candidateId: req.userId });

    if (!preferences) {
      preferences = new CandidatePreference({ candidateId: req.userId, ...req.body });
    } else {
      Object.assign(preferences, req.body);
    }

    await preferences.save();

    // Log activity
    await ActivityLog.create({
      userId: req.userId,
      activityType: 'profile_updated',
      relatedEntity: 'profile',
      metadata: { sectionName: 'Preferences' }
    });

    res.json({ message: 'Preferences updated', preferences });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// RESUME MANAGEMENT
// ============================================

router.get('/resumes', verifyToken, async (req, res) => {
  try {
    // if recruiter and candidateId query provided, fetch that candidate's resumes
    let targetId = req.userId;
    if (req.query.candidateId && req.user.role === 'recruiter') {
      targetId = req.query.candidateId;
    }

    const resumes = await Resume.find({ candidateId: targetId })
      .sort({ uploadedAt: -1 });

    res.json(resumes);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.post('/resumes', verifyToken, async (req, res) => {
  try {
    const { fileName, fileUrl, ...resumeData } = req.body;

    const resume = new Resume({
      candidateId: req.userId,
      fileName,
      fileUrl,
      ...resumeData
    });

    await resume.save();

    // Log activity
    await ActivityLog.create({
      userId: req.userId,
      activityType: 'resume_uploaded',
      relatedEntity: 'resume',
      relatedEntityId: resume._id
    });

    res.json({ message: 'Resume uploaded', resume });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.put('/resumes/:resumeId/default', verifyToken, async (req, res) => {
  try {
    // Remove default from all
    await Resume.updateMany({ candidateId: req.userId }, { isDefault: false });

    // Set this one as default
    const resume = await Resume.findByIdAndUpdate(
      req.params.resumeId,
      { isDefault: true },
      { new: true }
    );

    res.json({ message: 'Default resume updated', resume });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.delete('/resumes/:resumeId', verifyToken, async (req, res) => {
  try {
    const resume = await Resume.findByIdAndDelete(req.params.resumeId);

    // If it was default, set the latest one as default
    if (resume.isDefault) {
      const latestResume = await Resume.findOne({ candidateId: req.userId })
        .sort({ uploadedAt: -1 });
      if (latestResume) {
        latestResume.isDefault = true;
        await latestResume.save();
      }
    }

    res.json({ message: 'Resume deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// PROFILE RECOMMENDATIONS
// ============================================

router.get('/recommended-jobs', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Find jobs matching candidate's skills
    const matchingJobs = await Job.find({
      status: 'active',
      skills: { $in: user.skillsWithExperience?.map(s => s.skill) || [] }
    })
      .populate('company', 'name logo')
      .limit(10);

    // Get recently viewed jobs
    const recentlyApplied = await Application.find({
      jobSeekerId: req.userId
    }).select('jobId').limit(5);

    const recentJobIds = recentlyApplied.map(a => a.jobId);

    // Get similar jobs
    const similarJobs = await Job.find({
      status: 'active',
      _id: { $nin: recentJobIds }
    })
      .populate('company', 'name logo')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      recommendedForYou: matchingJobs,
      similarJobs: similarJobs
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// PROFILE VIEW TRACKING
// ============================================

/**
 * Post endpoint to record when a recruiter views a candidate profile
 * Called from recruiter dashboard/candidate profile page
 */
router.post('/profile-views/record', verifyToken, async (req, res) => {
  try {
    const { candidateId, viewDuration = 0, profileSection = 'general' } = req.body;

    if (!candidateId) {
      return res.status(400).json({ message: 'Candidate ID required' });
    }

    const recruiter = await User.findById(req.userId);
    if (!recruiter) {
      return res.status(404).json({ message: 'Recruiter not found' });
    }

    // Create profile view record
    const profileView = new ProfileView({
      candidateId,
      recruiterId: req.userId,
      viewDuration,
      profileSection,
      recruiterName: recruiter.name,
      recruiterCompany: recruiter.companyName || recruiter.company
    });

    await profileView.save();

    // Create notification for candidate
    await CandidateNotification.create({
      candidateId,
      type: 'profile_view',
      title: 'Profile Viewed',
      message: `${recruiter.name} from ${recruiter.companyName || 'a company'} viewed your profile`,
      relatedRecruiterId: req.userId,
      priority: 'medium',
      actionUrl: `/dashboard/recruiter-interactions`
    });

    res.json({ message: 'Profile view recorded', profileView });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ============================================
// INVITATIONS MANAGEMENT
// ============================================

// Get invitations for candidate
router.get('/invitations', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate('invitations.from', 'name companyName')
      .populate('invitations.jobId', 'title company location salary');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      invitations: user.invitations || [],
      total: (user.invitations || []).length
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Accept invitation
router.post('/invitations/:invitationId/accept', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const invitation = user.invitations.id(req.params.invitationId);
    if (!invitation) {
      return res.status(404).json({ message: 'Invitation not found' });
    }

    invitation.status = 'accepted';

    await user.save();

    // Create notification for recruiter
    if (invitation.from) {
      await CandidateNotification.create({
        candidateId: invitation.from,
        type: 'application_status',
        title: 'Invitation Accepted',
        message: `${user.name} accepted your invitation`,
        relatedJobId: invitation.jobId,
        priority: 'high'
      });
    }

    res.json({ message: 'Invitation accepted', invitation });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Reject invitation
router.post('/invitations/:invitationId/reject', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const invitation = user.invitations.id(req.params.invitationId);
    if (!invitation) {
      return res.status(404).json({ message: 'Invitation not found' });
    }

    invitation.status = 'rejected';

    await user.save();

    res.json({ message: 'Invitation rejected', invitation });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
