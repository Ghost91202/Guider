const express = require('express');
const router = express.Router();
const Shortlist = require('../models/Shortlist');
const CandidateContact = require('../models/CandidateContact');
const HiringPipeline = require('../models/HiringPipeline');
const SavedSearch = require('../models/SavedSearch');
const User = require('../models/User');
const Job = require('../models/Job');
const { verifyToken } = require('../middleware/auth');

// ==================== SHORTLIST ROUTES ====================

// Recruiter can fetch any candidate's resumes (for profile view)
router.get('/candidate/:candidateId/resumes', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }
    const { candidateId } = req.params;
    const resumes = await require('../models/Resume').find({ candidateId }).sort({ uploadedAt: -1 });
    res.json(resumes);
  } catch (err) {
    console.error('Error fetching candidate resumes:', err);
    res.status(500).json({ error: 'Server error fetching resumes' });
  }
});

// Get all shortlisted candidates for recruiter
router.get('/shortlist', verifyToken, async (req, res) => {
  try {
    // Fix: Use req.user.role instead of req.user.role from middleware
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }

    const { stage, jobId, page = 1, limit = 10 } = req.query;
    const query = { recruiterId: req.user.id };

    if (stage) {
      // Validate stage is valid
      const validStages = ['shortlisted', 'screening', 'technical_interview', 'hr_interview', 'offer', 'hired', 'rejected'];
      if (validStages.includes(stage)) {
        query.status = stage;
      } else {
        return res.status(400).json({ error: 'Invalid stage provided' });
      }
    }

    if (jobId) {
      query.jobId = jobId;
    }

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10)); // Max 100 results per page

    const shortlisted = await Shortlist.find(query)
      .populate('candidateId', 'name title currentCompany location profilePicture expectedSalary noticePeriod skillsWithExperience')
      .populate('jobId', 'title')
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const total = await Shortlist.countDocuments(query);

    res.json({
      shortlisted,
      total,
      pages: Math.ceil(total / limitNum),
      current: pageNum
    });
  } catch (error) {
    console.error('Error fetching shortlist:', error);
    res.status(500).json({ error: 'Server error fetching shortlist' });
  }
});

// Add candidate to shortlist
router.post('/shortlist', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }

    const { candidateId, jobId, tags } = req.body;

    // Validate input
    if (!candidateId) {
      return res.status(400).json({ error: 'candidateId is required' });
    }

    // Build query for duplicate check - handle null jobId properly
    const duplicateQuery = {
      recruiterId: req.user.id,
      candidateId
    };

    // Only check jobId if it's provided
    if (jobId) {
      duplicateQuery.jobId = jobId;
    }

    // Check if already shortlisted
    const existing = await Shortlist.findOne(duplicateQuery);

    if (existing) {
      return res.status(400).json({ error: 'Candidate already shortlisted for this job' });
    }

    const shortlist = new Shortlist({
      recruiterId: req.user.id,
      candidateId,
      jobId: jobId || null,
      tags: tags || []
    });

    await shortlist.save();
    await shortlist.populate('candidateId', 'name title');

    res.status(201).json({
      message: 'Candidate added to shortlist',
      shortlist
    });
  } catch (error) {
    console.error('Error adding to shortlist:', error);
    res.status(500).json({ error: 'Server error adding to shortlist' });
  }
});

// Remove from shortlist
router.delete('/shortlist/:shortlistId', verifyToken, async (req, res) => {
  try {
    const shortlist = await Shortlist.findOne({
      _id: req.params.shortlistId,
      recruiterId: req.user.id
    });

    if (!shortlist) {
      return res.status(404).json({ error: 'Shortlist entry not found' });
    }

    await Shortlist.deleteOne({ _id: req.params.shortlistId });

    res.json({ message: 'Removed from shortlist' });
  } catch (error) {
    console.error('Error removing from shortlist:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add note to shortlisted candidate
router.post('/shortlist/:shortlistId/notes', verifyToken, async (req, res) => {
  try {
    const { note } = req.body;

    const shortlist = await Shortlist.findOne({
      _id: req.params.shortlistId,
      recruiterId: req.user.id
    });

    if (!shortlist) {
      return res.status(404).json({ error: 'Shortlist entry not found' });
    }

    shortlist.notes.push({
      note,
      createdBy: req.user.id,
      createdAt: new Date()
    });

    await shortlist.save();

    res.json({
      message: 'Note added',
      notes: shortlist.notes
    });
  } catch (error) {
    console.error('Error adding note:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update candidate tags
router.put('/shortlist/:shortlistId/tags', verifyToken, async (req, res) => {
  try {
    const { tags } = req.body;

    const shortlist = await Shortlist.findOneAndUpdate(
      { _id: req.params.shortlistId, recruiterId: req.user.id },
      { tags },
      { new: true }
    );

    if (!shortlist) {
      return res.status(404).json({ error: 'Shortlist entry not found' });
    }

    res.json({ message: 'Tags updated', shortlist });
  } catch (error) {
    console.error('Error updating tags:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Bulk shortlist candidates
router.post('/shortlist/bulk', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }

    const { candidateIds, jobId } = req.body;

    // Validation
    if (!Array.isArray(candidateIds) || candidateIds.length === 0) {
      return res.status(400).json({ error: 'candidateIds must be a non-empty array' });
    }

    if (candidateIds.length > 1000) {
      return res.status(400).json({ error: 'Maximum 1000 candidates at a time' });
    }

    // Use allSettled to track individual failures
    const results = await Promise.allSettled(
      candidateIds.map(candidateId =>
        Shortlist.findOneAndUpdate(
          { recruiterId: req.user.id, candidateId, jobId },
          {
            recruiterId: req.user.id,
            candidateId,
            jobId: jobId || null,
            createdAt: new Date()
          },
          { upsert: true, new: true }
        )
      )
    );

    // Count successes and failures
    const succeeded = results.filter(r => r.status === 'fulfilled').length;
    const failed = results.filter(r => r.status === 'rejected').length;

    res.status(201).json({
      message: `Bulk shortlist completed: ${succeeded} succeeded, ${failed} failed`,
      succeeded,
      failed,
      totalRequested: candidateIds.length
    });
  } catch (error) {
    console.error('Error bulk shortlisting:', error);
    res.status(500).json({ error: 'Server error during bulk shortlist' });
  }
});

// ==================== HIRING PIPELINE ROUTES ====================

// Get hiring pipeline for a job
router.get('/pipeline/:jobId', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }

    const pipeline = await HiringPipeline.find({
      recruiterId: req.user.id,
      jobId: req.params.jobId
    })
      .populate('candidateId', 'name title currentCompany profilePicture')
      .sort({ position: 1 });

    // Group by stage
    const stages = {
      shortlisted: [],
      screening: [],
      technical_interview: [],
      hr_interview: [],
      offer: [],
      hired: [],
      rejected: []
    };

    pipeline.forEach(item => {
      if (stages[item.currentStage]) {
        stages[item.currentStage].push(item);
      }
    });

    res.json({ pipeline: stages, total: pipeline.length });
  } catch (error) {
    console.error('Error fetching pipeline:', error);
    res.status(500).json({ error: 'Server error fetching pipeline' });
  }
});

// Move candidate to different stage
router.put('/pipeline/:pipelineId/stage', verifyToken, async (req, res) => {
  try {
    const { newStage, notes, rating } = req.body;

    const pipeline = await HiringPipeline.findOne({
      _id: req.params.pipelineId,
      recruiterId: req.user.id
    });

    if (!pipeline) {
      return res.status(404).json({ error: 'Pipeline entry not found' });
    }

    // Exit current stage
    const currentStageIndex = pipeline.stages.findIndex(
      s => s.stage === pipeline.currentStage && !s.exitedAt
    );
    if (currentStageIndex !== -1) {
      pipeline.stages[currentStageIndex].exitedAt = new Date();
    }

    // Enter new stage
    pipeline.stages.push({
      stage: newStage,
      enteredAt: new Date(),
      notes: notes || '',
      rating: rating
    });

    pipeline.currentStage = newStage;
    pipeline.lastActivityAt = new Date();

    await pipeline.save();

    res.json({
      message: `Moved to ${newStage} stage`,
      pipeline
    });
  } catch (error) {
    console.error('Error updating pipeline stage:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ==================== CONTACT ROUTES ====================

// Send message/email to candidate
router.post('/contact', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }

    const { candidateId, contactMethod, subject, message, template, jobId } = req.body;

    // Validation
    if (!candidateId) {
      return res.status(400).json({ error: 'candidateId is required' });
    }

    const validMethods = ['email', 'message', 'call', 'whatsapp'];
    if (!validMethods.includes(contactMethod)) {
      return res.status(400).json({ error: 'Invalid contactMethod provided' });
    }

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }

    const contact = new CandidateContact({
      recruiterId: req.user.id,
      candidateId,
      contactMethod,
      subject: subject || '',
      message: message.substring(0, 5000), // Limit message size
      template: template || 'custom',
      jobId: jobId || null
    });

    await contact.save();

    // TODO: Send actual email/message based on contactMethod

    res.status(201).json({
      message: 'Message sent successfully',
      contact
    });
  } catch (error) {
    console.error('Error sending contact:', error);
    res.status(500).json({ error: 'Server error sending contact' });
  }
});

// Get contact history with candidate
router.get('/contact/:candidateId', verifyToken, async (req, res) => {
  try {
    const history = await CandidateContact.find({
      recruiterId: req.user.id,
      candidateId: req.params.candidateId
    }).sort({ sentAt: -1 });

    res.json({ history });
  } catch (error) {
    console.error('Error fetching contact history:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ==================== SAVED SEARCH ROUTES ====================

// Get all saved searches for recruiter
router.get('/saved-searches', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }

    const searches = await SavedSearch.find({
      recruiterId: req.user.id
    }).sort({ createdAt: -1 });

    res.json({ searches });
  } catch (error) {
    console.error('Error fetching saved searches:', error);
    res.status(500).json({ error: 'Server error fetching saved searches' });
  }
});

// Save a search
router.post('/saved-searches', verifyToken, async (req, res) => {
  try {
    if (req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied' });
    }

    const { name, filters } = req.body;

    const search = new SavedSearch({
      recruiterId: req.user.id,
      name,
      filters
    });

    await search.save();

    res.status(201).json({
      message: 'Search saved successfully',
      search
    });
  } catch (error) {
    console.error('Error saving search:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete saved search
router.delete('/saved-searches/:searchId', verifyToken, async (req, res) => {
  try {
    const search = await SavedSearch.findOne({
      _id: req.params.searchId,
      recruiterId: req.user.id
    });

    if (!search) {
      return res.status(404).json({ error: 'Saved search not found' });
    }

    await SavedSearch.deleteOne({ _id: req.params.searchId });

    res.json({ message: 'Saved search deleted' });
  } catch (error) {
    console.error('Error deleting saved search:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ==================== EXPORT ROUTES ====================

// Export candidates to CSV
router.post('/export/csv', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }

    const { candidateIds } = req.body;

    if (!Array.isArray(candidateIds) || candidateIds.length === 0) {
      return res.status(400).json({ error: 'candidateIds must be a non-empty array' });
    }

    if (candidateIds.length > 5000) {
      return res.status(400).json({ error: 'Maximum 5000 candidates can be exported' });
    }

    const candidates = await User.find({
      _id: { $in: candidateIds },
      role: 'jobseeker'
    }).select('name email title currentCompany currentLocation totalExperienceYears expectedSalary currency noticePeriod profileCompleteness');

    const escapeCSV = (value) => {
      if (value === null || value === undefined) return '';
      const stringVal = String(value);
      if (stringVal.includes(',') || stringVal.includes('"') || stringVal.includes('\n')) {
        return `"${stringVal.replace(/"/g, '""')}"`;
      }
      return stringVal;
    };

    let csv = 'Name,Email,Title,Company,Location,Experience (Years),Expected Salary,Currency,Notice Period,Profile Completeness\n';

    candidates.forEach(candidate => {
      csv += [escapeCSV(candidate.name),escapeCSV(candidate.email),escapeCSV(candidate.title || ''),escapeCSV(candidate.currentCompany || ''),escapeCSV(candidate.currentLocation || ''),candidate.totalExperienceYears || 0,candidate.expectedSalary || 0,candidate.currency || 'USD',escapeCSV(candidate.noticePeriod || ''),candidate.profileCompleteness || 0].join(',') + '\n';
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="candidates_${Date.now()}.csv"`);
    res.send(csv);
  } catch (error) {
    console.error('Error exporting CSV:', error);
    res.status(500).json({ error: 'Server error exporting CSV' });
  }
});

// ==================== COMPARISON ROUTES ====================

// Compare candidates
router.post('/compare', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'recruiter') {
      return res.status(403).json({ error: 'Access denied - Recruiter role required' });
    }

    const { candidateIds } = req.body;

    if (!Array.isArray(candidateIds) || candidateIds.length < 2) {
      return res.status(400).json({ error: 'Select at least 2 candidates to compare' });
    }

    if (candidateIds.length > 10) {
      return res.status(400).json({ error: 'Maximum 10 candidates can be compared at once' });
    }

    const candidates = await User.find({
      _id: { $in: candidateIds },
      role: 'jobseeker'
    }).select('name title currentCompany currentLocation totalExperienceYears expectedSalary noticePeriod skillsWithExperience education certifications');

    res.json({
      candidates,
      comparisonFields: [
        'title',
        'currentCompany',
        'currentLocation',
        'totalExperienceYears',
        'expectedSalary',
        'noticePeriod',
        'skillsWithExperience',
        'education',
        'certifications'
      ]
    });
  } catch (error) {
    console.error('Error comparing candidates:', error);
    res.status(500).json({ error: 'Server error comparing candidates' });
  }
});

module.exports = router;
