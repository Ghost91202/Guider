const express = require('express');
const Job = require('../models/Job');
const User = require('../models/User');
const Company = require('../models/Company');
const UsageTracking = require('../models/UsageTracking');
const { verifyToken } = require('../middleware/auth');
const { checkUsageLimit, incrementUsage } = require('../middleware/featureGating');
const { getPlanConfig } = require('../utils/subscriptionUtils');

const router = express.Router();

// list or search jobs with filters & pagination
router.get('/', async (req, res) => {
	try {
		const { search, location, company, postedBy, page = 1, limit = 20 } = req.query;
		const query = {};
		if (search) query.$text = { $search: search };
		if (location) query.location = new RegExp(location, 'i');
		if (company) query.company = company;
		if (postedBy) query.postedBy = postedBy;

		// if request includes a recruiter token, enforce company filter
		const auth = req.headers.authorization;
		if (auth) {
			const token = auth.split(' ')[1];
			try {
				const decoded = require('jsonwebtoken').verify(token, process.env.JWT_SECRET || 'secret');
				const User = require('../models/User');
				const recruiter = await User.findById(decoded.id);
				if (recruiter && recruiter.role === 'recruiter') {
					// determine company id if possible
					let companyId = recruiter.company || null;
					if (!companyId && recruiter.companyName) {
						const Company = require('../models/Company');
						const cmp = await Company.findOne({ name: recruiter.companyName });
						if (cmp) companyId = cmp._id;
					}
					if (companyId) {
						query.company = companyId;
					}
				}
			} catch (err) {
				// ignore invalid token
			}
		}

		const parsedPage = parseInt(page, 10);
		const parsedLimit = Math.min(parseInt(limit, 10) || 20, 100);

		const jobs = await Job.find(query)
			.populate('company')
			.populate('postedBy')
			.skip((parsedPage - 1) * parsedLimit)
			.limit(parsedLimit);

		const total = await Job.countDocuments(query);
		res.json({ jobs, total, page: parsedPage, limit: parsedLimit });
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

// get jobs posted by authenticated user (recruiter)
router.get('/my', verifyToken, async (req, res) => {
	try {
		const userId = req.userId;
		const jobs = await Job.find({ postedBy: userId })
			.populate('company')
			.populate('applicants');
		res.json({ jobs });
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

// get single job
router.get('/:id', async (req, res) => {
	try {
		const job = await Job.findById(req.params.id)
			.populate('company')
			.populate('applicants');
		if (!job) return res.status(404).json({ message: 'Job not found' });
		res.json(job);
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

// view applicants for a particular job (only poster)
router.get('/:id/applicants', verifyToken, async (req, res) => {
	try {
		const job = await Job.findById(req.params.id).populate('applicants', '-password');
		if (!job) return res.status(404).json({ message: 'Job not found' });
		if (job.postedBy?.toString() !== req.userId) {
			return res.status(403).json({ message: 'Not authorized' });
		}
		res.json({ applicants: job.applicants });
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

// create job (recruiters only)
router.post('/', verifyToken, async (req, res) => {
	try {
		// ensure the user exists and is a recruiter
		const user = await User.findById(req.userId);
		if (!user || user.role !== 'recruiter') {
			return res.status(403).json({ message: 'Only recruiters can post jobs' });
		}

		// Check job posting limit based on subscription
		const planConfig = getPlanConfig(user.subscriptionPlan);
		const jobPostingLimit = planConfig.limits?.job_postings;

		if (jobPostingLimit !== null && jobPostingLimit !== undefined) {
			// Get current month usage
			const now = new Date();
			const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
			const currentUsage = await UsageTracking.findOne({
				userId: req.userId,
				usageType: 'job_postings',
				month: startOfMonth
			});

			const usedPostings = currentUsage?.count || 0;
			if (usedPostings >= jobPostingLimit) {
				return res.status(403).json({
					message: `You have reached your monthly job posting limit (${jobPostingLimit}). Upgrade to Pro for unlimited postings.`,
					limit: jobPostingLimit,
					used: usedPostings,
					requiresUpgrade: true
				});
			}
		}

		// optionally accept company info from body and persist to profile
		const { companyName, companyWebsite } = req.body;
		if (companyName) {
			user.companyName = companyName;
		}
		if (companyWebsite) {
			user.companyWebsite = companyWebsite;
		}
		if (companyName || companyWebsite) {
			await user.save();
		}

		// if user has companyName, find or create a Company record
		let companyId = req.body.company;
		if (user.companyName) {
			let company = await Company.findOne({ name: user.companyName });
			if (!company) {
				company = new Company({
					name: user.companyName,
					website: user.companyWebsite,
					createdBy: user._id
				});
				await company.save();
			}
			companyId = company._id;
		}

		// ensure required fields exist
		if (!req.body.title || !req.body.description) {
			return res.status(400).json({ message: 'Title and description are required' });
		}
		if (!companyId) {
			return res.status(400).json({
				message: 'Company information is required. Add a company name to your profile or include companyName/companyWebsite in this request.'
			});
		}

		const job = new Job({ ...req.body, postedBy: user._id, company: companyId });
		await job.save();
		// increment jobsPosted count on user
		user.jobsPosted = (user.jobsPosted || 0) + 1;
		await user.save();

		// Track usage
		await incrementUsage(req.userId, 'job_postings');

		res.status(201).json(job);
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

// Calculate job compatibility for a candidate
router.post('/compatibility/:jobId', verifyToken, async (req, res) => {
	try {
		const { jobId } = req.params;
		const user = await User.findById(req.userId);

		if (!user) {
			return res.status(401).json({ message: 'Unauthorized' });
		}

		const job = await Job.findById(jobId);
		if (!job) {
			return res.status(404).json({ message: 'Job not found' });
		}

		// Extract candidate profile data
		const candidateSkills = (user.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
		const jobSkills = (job.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
		const candidateExperience = user.yearsOfExperience || 0;
		const jobExperience = job.requiredExperience || 0;
		const candidateLocation = (user.location || '').toLowerCase();
		const jobLocation = (job.location || '').toLowerCase();

		// 1. Skills Match (40%)
		let skillsMatched = 0;
		const missingSkills = [];

		jobSkills.forEach((skill) => {
			if (candidateSkills.includes(skill)) {
				skillsMatched++;
			} else {
				missingSkills.push(skill.charAt(0).toUpperCase() + skill.slice(1));
			}
		});

		const skillsMatch = jobSkills.length > 0
			? Math.round((skillsMatched / jobSkills.length) * 100)
			: 100;

		// 2. Experience Match (30%)
		let experienceMatch = 100;
		if (candidateExperience < jobExperience) {
			const gap = jobExperience - candidateExperience;
			if (gap === 1) experienceMatch = 90;
			else if (gap === 2) experienceMatch = 75;
			else if (gap >= 3) experienceMatch = 50;
		}

		// 3. Location Match (30%)
		let locationMatch = 0;
		const isRemote = jobLocation.toLowerCase().includes('remote');

		if (isRemote) {
			locationMatch = 100;
		} else if (candidateLocation === jobLocation) {
			locationMatch = 100;
		} else {
			locationMatch = 50;
		}

		// Calculate weighted overall score
		const overallScore = Math.round(
			(skillsMatch * 0.4) + (experienceMatch * 0.3) + (locationMatch * 0.3)
		);

		res.json({
			jobId,
			overallScore,
			skillsMatch,
			experienceMatch,
			locationMatch,
			missingSkills: missingSkills.slice(0, 5),
		});
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

module.exports = router;
