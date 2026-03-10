const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const Job = require('../models/Job');
const CandidateProfile = require('../models/CandidateProfile');
const JobMatchScore = require('../models/JobMatchScore');
const {
  calculateJobMatch,
  calculateBatchMatches,
  getMatchScore,
  saveMatchScore,
} = require('../utils/jobMatchingEngine');

// ==================== GET RECOMMENDATIONS ====================

// GET recommended jobs for candidate
router.get('/recommendations', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, minScore = 0 } = req.query;

    // Get candidate profile
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Candidate profile not found' });
    }

    // Get all active jobs
    const skip = (page - 1) * limit;
    const jobs = await Job.find({ status: { $ne: 'closed' } })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('companyId', 'name logo');

    if (jobs.length === 0) {
      return res.json({
        recommendations: [],
        pagination: { page: 1, limit, total: 0, pages: 0 },
      });
    }

    // Calculate matches for all jobs
    const recommendations = await Promise.all(
      jobs.map(async (job) => {
        // Check cache first
        let match = await getMatchScore(job._id, req.userId);

        if (!match || (new Date() - match.updatedAt) > 24 * 60 * 60 * 1000) {
          // Recalculate if cache is old
          const matchData = await calculateJobMatch(profile, job);
          match = await saveMatchScore(job._id, req.userId, matchData);
        }

        return {
          job: {
            id: job._id,
            title: job.title,
            description: job.description,
            company: job.companyId,
            location: job.locations,
            jobType: job.jobType,
            salaryRange: job.salaryRange,
            requiredSkills: job.requiredSkills,
          },
          matchScore: match.overallScore,
          matchDetails: {
            skillsMatch: match.skillsMatch,
            experienceMatch: match.experienceMatch,
            locationMatch: match.locationMatch,
            salaryMatch: match.salaryMatch,
            jobTypeMatch: match.jobTypeMatch,
            matchedSkills: match.matchedSkills,
            missingSkills: match.missingSkills,
          },
        };
      })
    );

    // Filter and sort by match score
    const filtered = recommendations
      .filter(r => r.matchScore >= minScore)
      .sort((a, b) => b.matchScore - a.matchScore);

    // Get total count of matching jobs
    const allMatches = await JobMatchScore.find({
      candidateId: req.userId,
      overallScore: { $gte: minScore },
    }).countDocuments();

    res.json({
      recommendations: filtered,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: allMatches,
        pages: Math.ceil(allMatches / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single job match details
router.get('/job-match/:jobId', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Candidate profile not found' });
    }

    const job = await Job.findById(req.params.jobId).populate('companyId');
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Calculate or retrieve match
    let match = await getMatchScore(job._id, req.userId);

    if (!match) {
      const matchData = await calculateJobMatch(profile, job);
      match = await saveMatchScore(job._id, req.userId, matchData);
    }

    res.json({
      job: {
        id: job._id,
        title: job.title,
        description: job.description,
        company: job.companyId,
        location: job.locations,
        jobType: job.jobType,
        salaryRange: job.salaryRange,
        requiredSkills: job.requiredSkills,
      },
      matchScore: match.overallScore,
      matchDetails: {
        skillsMatch: match.skillsMatch,
        experienceMatch: match.experienceMatch,
        locationMatch: match.locationMatch,
        salaryMatch: match.salaryMatch,
        jobTypeMatch: match.jobTypeMatch,
        matchedSkills: match.matchedSkills,
        missingSkills: match.missingSkills,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET match statistics
router.get('/stats', verifyToken, async (req, res) => {
  try {
    const stats = await JobMatchScore.aggregate([
      { $match: { candidateId: require('mongoose').Types.ObjectId(req.userId) } },
      {
        $group: {
          _id: null,
          totalMatches: { $sum: 1 },
          averageScore: { $avg: '$overallScore' },
          highMatches: { $sum: { $cond: ['{ $gte: ["$overallScore", 80] }', 1, 0] } },
          mediumMatches: { $sum: { $cond: ['{ $gte: ["$overallScore", 60] }', 1, 0] } },
          maxScore: { $max: '$overallScore' },
          minScore: { $min: '$overallScore' },
        },
      },
    ]);

    // Distribution by score
    const distribution = await JobMatchScore.aggregate([
      { $match: { candidateId: require('mongoose').Types.ObjectId(req.userId) } },
      {
        $bucket: {
          groupBy: '$overallScore',
          boundaries: [0, 20, 40, 60, 80, 100],
          default: 'Other',
          count: { $sum: 1 },
        },
      },
    ]);

    res.json({
      stats: stats[0] || { totalMatches: 0 },
      distribution,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== TRIGGER MATCHING ====================

// POST trigger manual matching
router.post('/trigger-matching', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Candidate profile not found' });
    }

    // Get all jobs that haven't been matched recently
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
    const jobs = await Job.find({
      status: { $ne: 'closed' },
      _id: {
        $nin: await JobMatchScore.find({
          candidateId: req.userId,
          updatedAt: { $gte: twoDaysAgo },
        }).distinct('jobId'),
      },
    }).limit(50);

    const matches = await calculateBatchMatches(req.userId, jobs);

    res.json({
      message: `Matched ${matches.length} jobs for your profile`,
      matchesCreated: matches.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
