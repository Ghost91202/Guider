const express = require('express');
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');
const CandidateNotification = require('../models/CandidateNotification');
const UsageTracking = require('../models/UsageTracking');
const { verifyToken } = require('../middleware/auth');
const { incrementUsage } = require('../middleware/featureGating');
const { getPlanConfig } = require('../utils/subscriptionUtils');

const router = express.Router();

// Apply to a job
router.post('/:jobId/apply', verifyToken, async (req, res) => {
	try {
		const job = await Job.findById(req.params.jobId).populate('company', 'name');
		if (!job) return res.status(404).json({ message: 'Job not found' });

		const userId = req.userId;
		const { coverLetter } = req.body;

		// Check if already applied
		const existingApplication = await Application.findOne({
			jobId: req.params.jobId,
			jobSeekerId: userId
		});

		if (existingApplication) {
			return res.status(400).json({ message: 'Already applied to this job' });
		}

		// Get candidate info
		const candidate = await User.findById(userId);

		// Check application limit based on subscription plan
		const planConfig = getPlanConfig(candidate.subscriptionPlan);
		const applicationLimit = planConfig.limits?.job_applications;

		if (applicationLimit !== null && applicationLimit !== undefined) {
			// Get current month usage
			const now = new Date();
			const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
			const currentUsage = await UsageTracking.findOne({
				userId: userId,
				usageType: 'job_applications',
				month: startOfMonth
			});

			const usedApplications = currentUsage?.count || 0;
			if (usedApplications >= applicationLimit) {
				return res.status(403).json({
					message: `You have reached your monthly application limit (${applicationLimit}). Upgrade to Pro for unlimited applications.`,
					limit: applicationLimit,
					used: usedApplications,
					requiresUpgrade: true
				});
			}
		}

		// Create application
		const application = new Application({
			jobSeekerId: userId,
			jobId: req.params.jobId,
			recruiterId: job.postedBy,
			coverLetter,
			status: 'applied',
			isPriority: candidate.subscriptionPlan === 'pro' || candidate.subscriptionPlan === 'enterprise',
			activities: [{
				action: 'applied',
				timestamp: new Date(),
				details: 'Application submitted'
			}]
		});

		await application.save();

		// Also add to job's applicants array for backward compatibility
		if (!job.applicants.includes(userId)) {
			job.applicants.push(userId);
			job.applicationCount = (job.applicationCount || 0) + 1;
			await job.save();
		}

		// Create notification for candidate
		await CandidateNotification.create({
			candidateId: userId,
			type: 'application_status',
			title: 'Application Submitted',
			message: `Your application for ${job.title} at ${job.company?.name || 'the company'} has been submitted`,
			relatedJobId: req.params.jobId,
			relatedApplicationId: application._id,
			priority: 'medium',
			actionUrl: `/candidate-dashboard?section=applications`
		});

		// Track usage
		await incrementUsage(userId, 'job_applications');

		res.json({ message: 'Applied successfully', application, isPriority: application.isPriority });
	} catch (err) {
		console.error('Application error:', err);
		res.status(500).json({ message: err.message });
	}
});

// Get all applications for a job seeker (candidate)
router.get('/my-applications', verifyToken, async (req, res) => {
	try {
		const applications = await Application.find({ jobSeekerId: req.userId })
			.populate('jobId', 'title company location salary jobType')
			.populate('jobId.company', 'name')
			.populate('recruiterId', 'name companyName')
			.sort({ appliedAt: -1 });

		res.json(applications);
	} catch (error) {
		console.error('Error fetching applications:', error);
		res.status(500).json({ message: 'Error fetching applications' });
	}
});

// Get application details for a candidate
router.get('/application/:applicationId', verifyToken, async (req, res) => {
	try {
		const application = await Application.findById(req.params.applicationId)
			.populate('jobId')
			.populate('jobId.company')
			.populate('recruiterId', 'name companyName email phone')
			.populate('recruiterComments.author', 'name');

		if (!application) {
			return res.status(404).json({ message: 'Application not found' });
		}

		// Verify the user is the job seeker
		if (application.jobSeekerId.toString() !== req.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		res.json(application);
	} catch (error) {
		console.error('Error fetching application:', error);
		res.status(500).json({ message: 'Error fetching application' });
	}
});

// Candidate: Rate and comment on job/company
router.put('/application/:applicationId/rate', verifyToken, async (req, res) => {
	try {
		const { rating, comments } = req.body;

		const application = await Application.findById(req.params.applicationId);
		if (!application) {
			return res.status(404).json({ message: 'Application not found' });
		}

		if (application.jobSeekerId.toString() !== req.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		application.candidateRating = rating;
		application.candidateComments = comments;
		await application.save();

		res.json({ message: 'Rating saved', application });
	} catch (error) {
		console.error('Error rating application:', error);
		res.status(500).json({ message: 'Error saving rating' });
	}
});

// Withdraw application
router.put('/application/:applicationId/withdraw', verifyToken, async (req, res) => {
	try {
		const application = await Application.findById(req.params.applicationId);
		if (!application) {
			return res.status(404).json({ message: 'Application not found' });
		}

		if (application.jobSeekerId.toString() !== req.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		application.status = 'withdrawn';
		application.lastUpdated = new Date();
		application.activities.push({
			action: 'withdrawn',
			details: 'Application withdrawn by candidate'
		});
		await application.save();

		res.json({ message: 'Application withdrawn', application });
	} catch (error) {
		console.error('Error withdrawing application:', error);
		res.status(500).json({ message: 'Error withdrawing application' });
	}
});

// Candidate cancel interview
router.post('/application/:applicationId/cancel-interview', verifyToken, async (req, res) => {
	try {
		const application = await Application.findById(req.params.applicationId);
		if (!application) {
			return res.status(404).json({ message: 'Application not found' });
		}

		if (application.jobSeekerId.toString() !== req.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		if (!application.interviewScheduled) {
			return res.status(400).json({ message: 'No interview scheduled for this application' });
		}

		const { cancellationReason } = req.body;

		// Update application interview status
		application.interviewScheduled = false;
		application.interviewCancelledByCandidate = true;
		application.interviewCancellationReason = cancellationReason || 'Interview cancelled by candidate';
		application.lastUpdated = new Date();
		application.activities.push({
			action: 'interview_cancelled',
			timestamp: new Date(),
			details: `Interview cancelled by candidate - ${cancellationReason || 'No reason provided'}`
		});
		await application.save();

		res.json({ message: 'Interview cancelled', application });
	} catch (error) {
		console.error('Error cancelling interview:', error);
		res.status(500).json({ message: 'Error cancelling interview' });
	}
});

// ============ RECRUITER ROUTES ============

// Get all applicants for recruiter's jobs
router.get('/recruiter/applicants', verifyToken, async (req, res) => {
	try {
		// Get all jobs posted by this recruiter
		const jobs = await Job.find({ postedBy: req.userId });
		const jobIds = jobs.map(j => j._id);

		// Get applications for these jobs
		const applications = await Application.find({ jobId: { $in: jobIds } })
			.populate('jobSeekerId', 'name email phone title location skills profilePicture')
			.populate('jobId', 'title')
			.populate('jobId.company', 'name')
			.sort({ appliedAt: -1 });

		res.json(applications);
	} catch (error) {
		console.error('Error fetching applicants:', error);
		res.status(500).json({ message: 'Error fetching applicants' });
	}
});

// Get applicants for a specific job
router.get('/recruiter/job/:jobId/applicants', verifyToken, async (req, res) => {
	try {
		// Verify recruiter owns this job
		const job = await Job.findById(req.params.jobId);
		if (!job || job.postedBy.toString() !== req.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		const applications = await Application.find({ jobId: req.params.jobId })
			.populate('jobSeekerId', 'name email phone title location skills profilePicture linkedinProfile githubProfile')
			.populate('recruiterId', 'name')
			.sort({ appliedAt: -1 });

		res.json(applications);
	} catch (error) {
		console.error('Error fetching job applicants:', error);
		res.status(500).json({ message: 'Error fetching applicants' });
	}
});

// View candidate profile (detailed)
router.get('/recruiter/candidate/:candidateId', verifyToken, async (req, res) => {
	try {
		const candidate = await User.findById(req.params.candidateId).select('-password');
		if (!candidate) {
			return res.status(404).json({ message: 'Candidate not found' });
		}

		// Get candidate ratings from all applications
		const ratings = await Application.find({
			jobSeekerId: req.params.candidateId,
			recruiterRating: { $exists: true, $ne: null }
		}).select('recruiterRating recruiterComments jobId').populate('jobId', 'title');

		res.json({ candidate, ratings });
	} catch (error) {
		console.error('Error fetching candidate profile:', error);
		res.status(500).json({ message: 'Error fetching profile' });
	}
});

// Update application status (reviewed, shortlisted, etc.)
router.put('/recruiter/application/:applicationId/status', verifyToken, async (req, res) => {
	try {
		const { status, notes } = req.body;

		const application = await Application.findById(req.params.applicationId);
		if (!application) {
			return res.status(404).json({ message: 'Application not found' });
		}

		// Verify recruiter owns this job
		const job = await Job.findById(application.jobId);
		if (job.postedBy.toString() !== req.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		const oldStatus = application.status;
		application.status = status;
		application.lastUpdated = new Date();
		application.statusUpdatedAt = new Date();

		application.activities.push({
			action: `status_changed_to_${status}`,
			details: `Status changed from ${oldStatus} to ${status}. ${notes || ''}`
		});

		await application.save();

		res.json({ message: 'Application status updated', application });
	} catch (error) {
		console.error('Error updating application status:', error);
		res.status(500).json({ message: 'Error updating status' });
	}
});

// Send interview invite
router.post('/recruiter/application/:applicationId/send-invite', verifyToken, async (req, res) => {
	try {
		const { message, interviewDate, interviewType } = req.body;

		const application = await Application.findById(req.params.applicationId);
		if (!application) {
			return res.status(404).json({ message: 'Application not found' });
		}

		// Verify recruiter owns this job
		const job = await Job.findById(application.jobId);
		if (job.postedBy.toString() !== req.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		application.inviteSent = true;
		application.inviteSentAt = new Date();
		application.inviteMessage = message;

		if (interviewDate) {
			application.interviewScheduled = true;
			application.interviewDate = interviewDate;
		}

		if (interviewType) {
			application.interviewType = interviewType;
		}

		application.activities.push({
			action: 'invite_sent',
			details: `Interview invite sent: ${message}`
		});

		await application.save();

		res.json({ message: 'Invite sent successfully', application });
	} catch (error) {
		console.error('Error sending invite:', error);
		res.status(500).json({ message: 'Error sending invite' });
	}
});

// Rate candidate
router.post('/recruiter/application/:applicationId/rate', verifyToken, async (req, res) => {
	try {
		const { rating, comment } = req.body;

		const application = await Application.findById(req.params.applicationId);
		if (!application) {
			return res.status(404).json({ message: 'Application not found' });
		}

		// Verify recruiter owns this job
		const job = await Job.findById(application.jobId);
		if (job.postedBy.toString() !== req.userId) {
			return res.status(403).json({ message: 'Unauthorized' });
		}

		application.recruiterRating = rating;

		// Add comment to comments array
		application.recruiterComments.push({
			author: req.userId,
			text: comment,
			rating,
			createdAt: new Date()
		});

		await application.save();

		res.json({ message: 'Rating saved', application });
	} catch (error) {
		console.error('Error rating candidate:', error);
		res.status(500).json({ message: 'Error saving rating' });
	}
});

// Get recruiter dashboard stats
router.get('/recruiter/stats', verifyToken, async (req, res) => {
	try {
		// Get all jobs posted by this recruiter
		const jobs = await Job.find({ postedBy: req.userId });
		const jobIds = jobs.map(j => j._id);

		// Get stats
		const totalApplications = await Application.countDocuments({ jobId: { $in: jobIds } });
		const applications = await Application.find({ jobId: { $in: jobIds } });

		const statuses = {
			applied: 0,
			reviewed: 0,
			shortlisted: 0,
			interview: 0,
			offer: 0,
			rejected: 0
		};

		applications.forEach(app => {
			if (statuses[app.status] !== undefined) {
				statuses[app.status]++;
			}
		});

		res.json({
			totalJobs: jobs.length,
			totalApplications,
			applicationsByStatus: statuses,
			invitesSent: applications.filter(a => a.inviteSent).length,
			interviewsScheduled: applications.filter(a => a.interviewScheduled).length
		});
	} catch (error) {
		console.error('Error fetching recruiter stats:', error);
		res.status(500).json({ message: 'Error fetching stats' });
	}
});

// GET all jobs the authenticated user has applied to (legacy)
router.get('/me', verifyToken, async (req, res) => {
	try {
		const userId = req.userId;
		const jobs = await Job.find({ applicants: userId });
		res.json({ applications: jobs });
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

module.exports = router;
