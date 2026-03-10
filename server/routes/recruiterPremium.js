const express = require('express');
const { verifyToken } = require('../middleware/auth');
const { checkFeatureAccess } = require('../middleware/featureGating');
const User = require('../models/User');
const Job = require('../models/Job');
const CandidateMatching = require('../models/CandidateMatching');
const Message = require('../models/Message');
const CandidateNotification = require('../models/CandidateNotification');

const router = express.Router();

// ========== AI CANDIDATE MATCHING ==========
/**
 * GET /api/recruiter/candidate-matches/:jobId
 * Get AI matched candidates for a job
 */
router.get('/candidate-matches/:jobId', verifyToken, checkFeatureAccess('pro', 'AI Candidate Matching'), async (req, res) => {
  try {
    const { jobId } = req.params;
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    // Verify recruiter owns this job
    const job = await Job.findById(jobId);
    if (!job || job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized to view matches for this job' });
    }

    const matches = await CandidateMatching.find({ jobId })
      .populate('candidateId', 'name title currentCompany totalExperienceYears location skills')
      .sort({ matchScore: -1, rank: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await CandidateMatching.countDocuments({ jobId });

    res.json({
      matches,
      job: {
        title: job.title,
        id: job._id
      },
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching candidate matches', error: err.message });
  }
});

/**
 * POST /api/recruiter/generate-matches/:jobId
 * Generate AI matches for a job
 */
router.post('/generate-matches/:jobId', verifyToken, checkFeatureAccess('pro', 'AI Candidate Matching'), async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job || job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized to generate matches for this job' });
    }

    // Find candidates with matching skills
    const jobSkills = job.skills || [];
    const jobExperience = job.experienceRequired || 0;
    const jobLocation = job.location;

    const candidates = await User.find({
      role: 'jobseeker',
      skills: { $in: jobSkills },
      activeLookingForJob: true
    }).select('name skills totalExperienceYears location currentSalary expectedSalary');

    // Calculate match scores
    const matches = [];
    for (const candidate of candidates) {
      const skillMatch = jobSkills.length > 0
        ? (candidate.skills.filter(s => jobSkills.includes(s)).length / jobSkills.length) * 100
        : 0;
      const experienceMatch = Math.max(0, 100 - Math.abs(candidate.totalExperienceYears - jobExperience) * 10);
      const locationMatch = candidate.location === jobLocation ? 100 : 50;
      const salaryMatch = 75; // simplified

      const overallScore = Math.round(
        skillMatch * 0.4 + experienceMatch * 0.3 + locationMatch * 0.2 + salaryMatch * 0.1
      );

      if (overallScore >= 50) { // Only include 50% or better matches
        const existing = await CandidateMatching.findOne({
          jobId,
          candidateId: candidate._id
        });

        if (!existing) {
          matches.push({
            jobId,
            candidateId: candidate._id,
            matchScore: overallScore,
            skillMatch: Math.round(skillMatch),
            experienceMatch: Math.round(experienceMatch),
            locationMatch: Math.round(locationMatch),
            salaryMatch: Math.round(salaryMatch),
            matchingSkills: candidate.skills.filter(s => jobSkills.includes(s)),
            missingSkills: jobSkills.filter(s => !candidate.skills.includes(s)),
            candidateName: candidate.name,
            candidateTitle: candidate.currentJobTitle,
            candidateExperience: candidate.totalExperienceYears,
            candidateLocation: candidate.location,
            candidateSalaryExpectation: candidate.expectedSalary
          });
        }
      }
    }

    if (matches.length > 0) {
      // Add rank
      matches.forEach((m, idx) => m.rank = idx + 1);
      await CandidateMatching.insertMany(matches);
    }

    res.json({
      message: `Generated ${matches.length} candidate matches`,
      count: matches.length,
      topMatches: matches.slice(0, 5)
    });
  } catch (err) {
    res.status(500).json({ message: 'Error generating candidate matches', error: err.message });
  }
});

// ========== INVITE CANDIDATES ==========
/**
 * POST /api/recruiter/invite-candidate
 * Invite a candidate to apply for a job
 */
router.post('/invite-candidate', verifyToken, checkFeatureAccess('pro', 'Invite Candidates'), async (req, res) => {
  try {
    const { candidateId, jobId, message: customMessage } = req.body;

    if (!candidateId || !jobId) {
      return res.status(400).json({ message: 'Candidate and Job IDs are required' });
    }

    // Verify recruiter owns this job
    const job = await Job.findById(jobId);
    if (!job || job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized to invite for this job' });
    }

    const candidate = await User.findById(candidateId);
    if (!candidate || candidate.role !== 'jobseeker') {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    const recruiter = await User.findById(req.userId);

    // Create notification for candidate
    const inviteMessage = customMessage ||
      `${recruiter.name} from ${recruiter.companyName} invited you to apply for "${job.title}"`;

    await CandidateNotification.create({
      candidateId,
      type: 'job_alert_match',
      title: `Invitation to apply for ${job.title}`,
      message: inviteMessage,
      relatedJobId: jobId,
      relatedRecruiterId: req.userId,
      priority: 'high',
      actionUrl: `/jobs/${jobId}`
    });

    // Update candidate matching record if exists
    await CandidateMatching.findOneAndUpdate(
      { jobId, candidateId },
      { invited: true, invitedAt: new Date() },
      { upsert: false }
    );

    res.json({
      message: 'Invitation sent to candidate',
      candidateName: candidate.name,
      jobTitle: job.title
    });
  } catch (err) {
    res.status(500).json({ message: 'Error sending invitation', error: err.message });
  }
});

/**
 * POST /api/recruiter/bulk-invite
 * Invite multiple candidates to apply for a job
 */
router.post('/bulk-invite', verifyToken, checkFeatureAccess('enterprise', 'Bulk Candidate Invites'), async (req, res) => {
  try {
    const { candidateIds, jobId, message: customMessage } = req.body;

    if (!candidateIds || !Array.isArray(candidateIds) || candidateIds.length === 0) {
      return res.status(400).json({ message: 'At least one candidate ID is required' });
    }

    if (!jobId) {
      return res.status(400).json({ message: 'Job ID is required' });
    }

    // Verify recruiter owns this job
    const job = await Job.findById(jobId);
    if (!job || job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized to invite for this job' });
    }

    const recruiter = await User.findById(req.userId);
    const inviteMessage = customMessage ||
      `${recruiter.name} from ${recruiter.companyName} invited you to apply for "${job.title}"`;

    const notifications = [];
    for (const candidateId of candidateIds) {
      const candidate = await User.findById(candidateId);
      if (candidate && candidate.role === 'jobseeker') {
        notifications.push({
          candidateId,
          type: 'job_alert_match',
          title: `Invitation to apply for ${job.title}`,
          message: inviteMessage,
          relatedJobId: jobId,
          relatedRecruiterId: req.userId,
          priority: 'high',
          actionUrl: `/jobs/${jobId}`,
          createdAt: new Date()
        });
      }
    }

    if (notifications.length > 0) {
      await CandidateNotification.insertMany(notifications);
    }

    res.json({
      message: `Invitations sent to ${notifications.length} candidates`,
      count: notifications.length,
      jobTitle: job.title
    });
  } catch (err) {
    res.status(500).json({ message: 'Error sending bulk invitations', error: err.message });
  }
});

// ========== FEATURED JOBS ==========
/**
 * POST /api/recruiter/featured-job/:jobId
 * Make a job featured (appears at top of search)
 */
router.post('/featured-job/:jobId', verifyToken, checkFeatureAccess('pro', 'Featured Job Listings'), async (req, res) => {
  try {
    const { jobId } = req.params;
    const { duration = 7 } = req.body; // 7, 14, or 30 days

    if (![7, 14, 30].includes(duration)) {
      return res.status(400).json({ message: 'Duration must be 7, 14, or 30 days' });
    }

    const job = await Job.findById(jobId);
    if (!job || job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized to feature this job' });
    }

    const featureEndDate = new Date();
    featureEndDate.setDate(featureEndDate.getDate() + duration);

    const updatedJob = await Job.findByIdAndUpdate(
      jobId,
      {
        isFeatured: true,
        featuredUntil: featureEndDate,
        featureBadge: {
          text: 'Featured Job',
          color: '#FFD700',
          icon: '⭐'
        },
        updatedAt: new Date()
      },
      { new: true }
    );

    res.json({
      message: 'Job featured successfully',
      job: {
        id: updatedJob._id,
        title: updatedJob.title,
        isFeatured: updatedJob.isFeatured,
        featuredUntil: updatedJob.featuredUntil,
        duration
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error featuring job', error: err.message });
  }
});

// ========== CANDIDATE ANALYTICS ==========
/**
 * GET /api/recruiter/job-analytics/:jobId
 * Get analytics for a specific job
 */
router.get('/job-analytics/:jobId', verifyToken, checkFeatureAccess('pro', 'Candidate Analytics'), async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    if (!job || job.postedBy.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized to view analytics for this job' });
    }

    // Get analytics data
    const totalViews = job.views || 0;
    const totalApplications = job.applications || 0;
    const shortlistedCandidates = job.shortlisted || 0;
    const invitationsSent = job.invitationsSent || 0;

    // Calculate metrics
    const conversionRate = totalViews > 0 ? Math.round((totalApplications / totalViews) * 100) : 0;
    const closeRate = totalApplications > 0 ? Math.round((shortlistedCandidates / totalApplications) * 100) : 0;

    res.json({
      jobId,
      jobTitle: job.title,
      status: job.status,
      postedDate: job.createdAt,
      metrics: {
        totalViews,
        totalApplications,
        shortlistedCandidates,
        invitationsSent,
        conversionRate: `${conversionRate}%`,
        closeRate: `${closeRate}%`,
        averageTimeToHire: job.averageTimeToHire || 'N/A'
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching job analytics', error: err.message });
  }
});

/**
 * GET /api/recruiter/company-analytics
 * Get analytics across all company jobs
 */
router.get('/company-analytics', verifyToken, checkFeatureAccess('pro', 'Candidate Analytics'), async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can view company analytics' });
    }

    const jobs = await Job.find({ postedBy: req.userId });

    const totalViews = jobs.reduce((sum, job) => sum + (job.views || 0), 0);
    const totalApplications = jobs.reduce((sum, job) => sum + (job.applications || 0), 0);
    const totalShortlisted = jobs.reduce((sum, job) => sum + (job.shortlisted || 0), 0);
    const totalJobs = jobs.length;
    const activeJobs = jobs.filter(j => j.status === 'active').length;

    res.json({
      companyName: recruiter.companyName,
      metrics: {
        totalJobs,
        activeJobs,
        totalViews,
        totalApplications,
        totalShortlisted,
        conversionRate: totalViews > 0 ? `${Math.round((totalApplications / totalViews) * 100)}%` : '0%'
      },
      topJobs: jobs
        .sort((a, b) => (b.applications || 0) - (a.applications || 0))
        .slice(0, 5)
        .map(j => ({
          title: j.title,
          applications: j.applications || 0,
          views: j.views || 0
        }))
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching company analytics', error: err.message });
  }
});

// ========== RECRUITER MESSAGING ==========
/**
 * POST /api/recruiter/messages/send
 * Send message to candidate
 */
router.post('/messages/send', verifyToken, checkFeatureAccess('pro', 'Recruiter Messaging'), async (req, res) => {
  try {
    const { recipientId, subject, content, jobId } = req.body;

    if (!recipientId || !content) {
      return res.status(400).json({ message: 'Recipient and content are required' });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient || recipient.role !== 'jobseeker') {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    const message = await Message.create({
      senderId: req.userId,
      recipientId,
      subject,
      content,
      jobId,
      createdAt: new Date()
    });

    // Create notification for candidate
    const recruiter = await User.findById(req.userId);
    await CandidateNotification.create({
      candidateId: recipientId,
      type: 'recruiter_message',
      title: `Message from ${recruiter.name}`,
      message: content.substring(0, 100),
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
 * GET /api/recruiter/messages/inbox
 * Get all messages for recruiter
 */
router.get('/messages/inbox', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const messages = await Message.find({
      recipientId: req.userId,
      isDeleted: false
    })
      .populate('senderId', 'name title')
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

// ========== COMPANY BRANDING (Enterprise) ==========
/**
 * PUT /api/recruiter/company-branding
 * Customize company branding and profile
 */
router.put('/company-branding', verifyToken, checkFeatureAccess('enterprise', 'Company Branding'), async (req, res) => {
  try {
    const { aboutCompany, culture, benefits, logo, coverImage, website, socialLinks } = req.body;

    const recruiter = await User.findById(req.userId);
    if (recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can update company branding' });
    }

    const updatedRecruiter = await User.findByIdAndUpdate(
      req.userId,
      {
        companyAbout: aboutCompany,
        companyCulture: culture,
        companyBenefits: benefits,
        companyLogo: logo,
        companyCoverImage: coverImage,
        companyWebsite: website,
        companySocialLinks: socialLinks,
        updatedAt: new Date()
      },
      { new: true }
    );

    res.json({
      message: 'Company branding updated successfully',
      branding: {
        companyName: updatedRecruiter.companyName,
        aboutCompany: updatedRecruiter.companyAbout,
        culture: updatedRecruiter.companyCulture,
        benefits: updatedRecruiter.companyBenefits
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Error updating company branding', error: err.message });
  }
});

module.exports = router;
