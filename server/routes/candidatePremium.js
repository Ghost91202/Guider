const express = require('express');
const { verifyToken } = require('../middleware/auth');
const { checkFeatureAccess, checkUsageLimit, incrementUsage, hasFeatureAccess } = require('../middleware/featureGating');
const User = require('../models/User');
const ProfileView = require('../models/ProfileView');
const CandidateBoost = require('../models/CandidateBoost');
const JobRecommendation = require('../models/JobRecommendation');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const Message = require('../models/Message');
const CandidateNotification = require('../models/CandidateNotification');
const Job = require('../models/Job');

const router = express.Router();

// debug log to confirm the premium routes are loaded
console.log('candidatePremium routes initialized');

// ========== PROFILE BOOST ==========
/**
 * POST /api/candidate/boost-profile
 * Allow candidates to boost their profiles
 */
router.post('/boost-profile', verifyToken, async (req, res) => {
  try {
    const { duration = 7 } = req.body; // 7, 14, 30 days

    if (![7, 14, 30].includes(duration)) {
      return res.status(400).json({ message: 'Invalid duration. Choose 7, 14, or 30 days.' });
    }

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + duration);

    const boost = await CandidateBoost.create({
      candidateId: req.userId,
      boostType: 'featured_candidate',
      duration,
      endDate,
      startDate: new Date(),
      paymentStatus: 'completed',
      isActive: true
    });

    res.json({
      message: 'Profile boost activated successfully',
      boost: {
        id: boost._id,
        duration,
        endDate,
        badge: boost.badge
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error activating profile boost', error: err.message });
  }
});

/**
 * GET /api/candidate/boost-status
 * Check if candidate's profile is currently boosted
 */
router.get('/boost-status', verifyToken, async (req, res) => {
  try {
    const activeBoost = await CandidateBoost.findOne({
      candidateId: req.userId,
      isActive: true,
      endDate: { $gt: new Date() }
    });

    res.json({
      boosted: !!activeBoost,
      boost: activeBoost || null
    });
  } catch (err) {
    res.status(500).json({ message: 'Error checking boost status', error: err.message });
  }
});

// ========== PROFILE VIEWS ==========
/**
 * GET /api/candidate/profile-views
 * Get list of recruiter profile views
 */
router.get('/profile-views', verifyToken, async (req, res) => {
  console.log('candidatePremium /profile-views called for user', req.userId);
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const views = await ProfileView.find({ candidateId: req.userId })
      .populate('recruiterId', 'name title companyName profilePicture')
      .sort({ viewedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await ProfileView.countDocuments({ candidateId: req.userId });

    res.json({
      views,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching profile views', error: err.message });
  }
});

/**
 * POST /api/candidate/profile-view
 * Record a profile view (called by recruiter's system)
 */
router.post('/profile-view', verifyToken, async (req, res) => {
  try {
    const { candidateId, viewDuration = 0 } = req.body;

    const user = await User.findById(req.userId);
    if (user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can record profile views' });
    }

    const view = await ProfileView.create({
      candidateId,
      recruiterId: req.userId,
      viewedAt: new Date(),
      viewDuration,
      recruiterName: user.name,
      recruiterCompany: user.companyName
    });

    // Create notification for candidate
    if (await hasFeatureAccess(candidateId, 'pro')) {
      const recruiter = await User.findById(req.userId);
      await CandidateNotification.create({
        candidateId,
        type: 'profile_view',
        title: 'Your profile was viewed',
        message: `${recruiter.name} from ${recruiter.companyName} viewed your profile`,
        relatedRecruiterId: req.userId,
        priority: 'medium'
      });
    }

    res.json({
      message: 'Profile view recorded',
      view
    });
  } catch (err) {
    res.status(500).json({ message: 'Error recording profile view', error: err.message });
  }
});

// ========== JOB RECOMMENDATIONS ==========
/**
 * GET /api/candidate/recommendations
 * Get AI recommended jobs for candidate
 */
router.get('/recommendations', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, sortBy = 'matchScore' } = req.query;
    const skip = (page - 1) * limit;

    const recommendations = await JobRecommendation.find({
      candidateId: req.userId,
      expiresAt: { $gt: new Date() }
    })
      .populate('jobId')
      .sort({ [sortBy]: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await JobRecommendation.countDocuments({
      candidateId: req.userId,
      expiresAt: { $gt: new Date() }
    });

    res.json({
      recommendations,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching recommendations', error: err.message });
  }
});

/**
 * POST /api/candidate/generate-recommendations
 * Generate job recommendations for candidate (admin/system endpoint)
 */
router.post('/generate-recommendations', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || user.role !== 'jobseeker') {
      return res.status(403).json({ message: 'Only candidates can request recommendations' });
    }

    // Get candidate's skills and details
    const candidateSkills = user.skills || [];
    const candidateExperience = user.totalExperienceYears || 0;
    const candidateLocation = user.currentLocation || user.location;

    // Find matching jobs
    const jobs = await Job.find({
      status: 'active',
      $or: [
        { skills: { $in: candidateSkills } },
        { location: candidateLocation }
      ]
    }).limit(50);

    // Score and create recommendations (simplified algorithm)
    const recommendations = [];
    for (const job of jobs) {
      const skillMatch = job.skills
        ? (candidateSkills.filter(s => job.skills.includes(s)).length / job.skills.length) * 100
        : 0;
      const locationMatch = job.location === candidateLocation ? 100 : 0;
      const matchScore = Math.round((skillMatch * 0.6 + locationMatch * 0.4));

      if (matchScore >= 40) { // Only if 40% or better match
        const existing = await JobRecommendation.findOne({
          candidateId: req.userId,
          jobId: job._id
        });

        if (!existing) {
          recommendations.push({
            candidateId: req.userId,
            jobId: job._id,
            matchScore,
            skillMatch: Math.round(skillMatch),
            locationMatch: Math.round(locationMatch),
            matchingSkills: candidateSkills.filter(s => job.skills && job.skills.includes(s))
          });
        }
      }
    }

    if (recommendations.length > 0) {
      await JobRecommendation.insertMany(recommendations);
    }

    res.json({
      message: `Generated ${recommendations.length} job recommendations`,
      count: recommendations.length
    });
  } catch (err) {
    res.status(500).json({ message: 'Error generating recommendations', error: err.message });
  }
});

// ========== RESUME ANALYSIS ==========
/**
 * POST /api/candidate/analyze-resume
 * Analyze candidate's resume with AI
 */
router.post('/analyze-resume', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user.resume) {
      return res.status(400).json({ message: 'No resume found. Please upload a resume first.' });
    }

    // Simplified analysis based on existing profile data
    const skills = user.skills || [];
    const experience = user.totalExperienceYears || 0;
    const education = user.education || [];
    const certifications = user.certifications || [];

    // Calculate scores
    const formatScore = skills.length > 0 && education.length > 0 ? 85 : 70;
    const contentScore = Math.min(100, 60 + (skills.length * 5) + (experience * 2));
    const keywordsScore = Math.min(100, 65 + (skills.length * 3));
    const skillsScore = Math.min(100, 70 + (skills.length * 2));
    const overallScore = Math.round((formatScore + contentScore + keywordsScore + skillsScore) / 4);

    // Generate suggestions
    const suggestions = [];
    if (skills.length === 0) {
      suggestions.push({ category: 'skills', suggestion: 'Add more technical skills to your resume', priority: 'high' });
    }
    if (education.length === 0) {
      suggestions.push({ category: 'education', suggestion: 'Add your education details', priority: 'medium' });
    }
    if (!user.resume) {
      suggestions.push({ category: 'content', suggestion: 'Upload a structured resume for better analysis', priority: 'high' });
    }

    const analysis = await ResumeAnalysis.findOneAndUpdate(
      { userId: req.userId },
      {
        userId: req.userId,
        overallScore,
        scores: {
          format: formatScore,
          content: contentScore,
          keywords: keywordsScore,
          skills: skillsScore
        },
        detectedSkills: skills.map(s => ({
          skill: s,
          confidence: 85 + Math.random() * 15,
          category: 'technical'
        })),
        suggestions,
        insights: {
          totalExperienceDetected: `${experience} years`,
          educationLevels: education.map(e => e.degree),
          toolsAndTechnologies: skills,
          certifications: certifications.map(c => c.name)
        },
        analyzedAt: new Date()
      },
      { upsert: true, new: true }
    );

    res.json({
      message: 'Resume analysis completed',
      analysis
    });
  } catch (err) {
    res.status(500).json({ message: 'Error analyzing resume', error: err.message });
  }
});

/**
 * GET /api/candidate/resume-analysis
 * Get latest resume analysis
 */
router.get('/resume-analysis', verifyToken, async (req, res) => {
  try {
    const analysis = await ResumeAnalysis.findOne({ userId: req.userId }).sort({ analyzedAt: -1 });

    if (!analysis) {
      return res.json({
        message: 'No resume analysis found',
        analysis: null
      });
    }

    res.json({ analysis });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching resume analysis', error: err.message });
  }
});

// ========== MESSAGING ==========
/**
 * POST /api/candidate/messages
 * Send message to recruiter
 */
router.post('/messages/send', verifyToken, async (req, res) => {
  try {
    const { recipientId, subject, content } = req.body;

    if (!recipientId || !content) {
      return res.status(400).json({ message: 'Recipient and content are required' });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient || recipient.role !== 'recruiter') {
      return res.status(404).json({ message: 'Recruiter not found' });
    }

    const message = await Message.create({
      senderId: req.userId,
      recipientId,
      subject,
      content,
      createdAt: new Date()
    });

    // Create notification for recruiter
    await CandidateNotification.create({
      candidateId: recipientId,
      type: 'recruiter_message',
      title: 'New message from candidate',
      message: `You have a new message from a candidate`,
      relatedRecruiterId: req.userId,
      priority: 'high'
    });

    res.json({
      message: 'Message sent successfully',
      messageId: message._id
    });
  } catch (err) {
    res.status(500).json({ message: 'Error sending message', error: err.message });
  }
});

/**
 * GET /api/candidate/messages/inbox
 * Get all messages for candidate
 */
router.get('/messages/inbox', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const messages = await Message.find({
      recipientId: req.userId,
      isDeleted: false
    })
      .populate('senderId', 'name title companyName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Message.countDocuments({
      recipientId: req.userId,
      isDeleted: false
    });

    res.json({
      messages,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching messages', error: err.message });
  }
});

// ========== AUTO APPLY FEATURE ==========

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
    const Application = require('../models/Application');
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

module.exports = router;
