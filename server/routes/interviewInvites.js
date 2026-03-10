const express = require('express');
const Interview = require('../models/Interview');
const User = require('../models/User');
const Application = require('../models/Application');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/interview-invites
 * Get all pending interview invites for the logged-in candidate
 */
router.get('/', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'jobseeker') {
      return res.status(403).json({ message: 'Only candidates can view interview invites' });
    }

    // Find all scheduled interviews for this candidate
    const interviews = await Interview.find({
      candidateId: req.userId,
      status: 'scheduled'
    })
      .populate('jobId', 'title company description')
      .populate('recruiterId', 'name email phone companyName')
      .populate('applicationId', 'jobId jobSeekerId')
      .sort({ scheduledDate: 1 });

    res.json({
      interviews,
      total: interviews.length
    });
  } catch (error) {
    console.error('Error fetching interview invites:', error);
    res.status(500).json({ message: 'Error fetching interview invites' });
  }
});

/**
 * GET /api/interview-invites/:interviewId
 * Get details of a specific interview invite
 */
router.get('/:interviewId', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'jobseeker') {
      return res.status(403).json({ message: 'Only candidates can view interview invites' });
    }

    const interview = await Interview.findById(req.params.interviewId)
      .populate('jobId', 'title company description salary jobType')
      .populate('recruiterId', 'name email phone companyName')
      .populate('applicationId', 'jobId jobSeekerId');

    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    // Authorization: candidate can only view their own interview invites
    if (interview.candidateId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    res.json(interview);
  } catch (error) {
    console.error('Error fetching interview details:', error);
    res.status(500).json({ message: 'Error fetching interview details' });
  }
});

/**
 * POST /api/interview-invites/:interviewId/accept
 * Candidate accepts an interview invite
 */
router.post('/:interviewId/accept', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'jobseeker') {
      return res.status(403).json({ message: 'Only candidates can accept interviews' });
    }

    const interview = await Interview.findById(req.params.interviewId);
    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    // Authorization: candidate can only accept their own interview
    if (interview.candidateId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Check if interview is still in scheduled status
    if (interview.status !== 'scheduled') {
      return res.status(400).json({
        message: `Cannot accept interview - current status: ${interview.status}`
      });
    }

    // Update interview status
    interview.candidateConfirmed = true;
    interview.candidateConfirmedAt = new Date();
    interview.candidateResponse = 'accepted';
    await interview.save();

    // Log activity in application if it exists
    try {
      const application = await Application.findById(interview.applicationId);
      if (application) {
        application.activities.push({
          action: 'interview_accepted',
          timestamp: new Date(),
          details: `Candidate accepted ${interview.type} interview scheduled for ${interview.scheduledDate}`
        });
        await application.save();
      }
    } catch (activityErr) {
      console.error('Error logging activity:', activityErr);
    }

    res.json({
      message: 'Interview accepted successfully',
      interview
    });
  } catch (error) {
    console.error('Error accepting interview:', error);
    res.status(500).json({ message: 'Error accepting interview' });
  }
});

/**
 * POST /api/interview-invites/:interviewId/reject
 * Candidate rejects an interview invite
 */
router.post('/:interviewId/reject', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'jobseeker') {
      return res.status(403).json({ message: 'Only candidates can reject interviews' });
    }

    const { rejectionReason } = req.body;
    const interview = await Interview.findById(req.params.interviewId);

    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    // Authorization: candidate can only reject their own interview
    if (interview.candidateId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Check if interview is still in scheduled status
    if (interview.status !== 'scheduled') {
      return res.status(400).json({
        message: `Cannot reject interview - current status: ${interview.status}`
      });
    }

    // Update interview status
    interview.candidateConfirmed = false;
    interview.status = 'cancelled';
    interview.candidateResponse = 'rejected';
    interview.cancellationReason = rejectionReason || 'Candidate rejected interview';
    interview.cancelledAt = new Date();
    await interview.save();

    // Log activity in application if it exists
    try {
      const application = await Application.findById(interview.applicationId);
      if (application) {
        application.activities.push({
          action: 'interview_rejected',
          timestamp: new Date(),
          details: `Candidate rejected ${interview.type} interview - ${rejectionReason || 'No reason provided'}`
        });
        await application.save();
      }
    } catch (activityErr) {
      console.error('Error logging activity:', activityErr);
    }

    res.json({
      message: 'Interview rejected successfully',
      interview
    });
  } catch (error) {
    console.error('Error rejecting interview:', error);
    res.status(500).json({ message: 'Error rejecting interview' });
  }
});

/**
 * POST /api/interview-invites/:interviewId/reschedule
 * Candidate requests to reschedule an interview
 */
router.post('/:interviewId/reschedule', verifyToken, async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'jobseeker') {
      return res.status(403).json({ message: 'Only candidates can reschedule interviews' });
    }

    const { proposedDate, proposedTime, reason } = req.body;
    if (!proposedDate || !proposedTime) {
      return res.status(400).json({
        message: 'Proposed date and time are required'
      });
    }

    const interview = await Interview.findById(req.params.interviewId);
    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    // Authorization: candidate can only reschedule their own interview
    if (interview.candidateId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Check if interview is still in scheduled status
    if (interview.status !== 'scheduled') {
      return res.status(400).json({
        message: `Cannot reschedule interview - current status: ${interview.status}`
      });
    }

    // Store original details and update with new proposal
    interview.rescheduleRequest = {
      originalDate: interview.scheduledDate,
      originalTime: interview.scheduledTime,
      proposedDate: new Date(proposedDate),
      proposedTime,
      reason,
      requestedAt: new Date(),
      status: 'pending' // pending, approved, rejected
    };

    await interview.save();

    // Log activity
    try {
      const application = await Application.findById(interview.applicationId);
      if (application) {
        application.activities.push({
          action: 'interview_reschedule_requested',
          timestamp: new Date(),
          details: `Candidate requested reschedule to ${proposedDate} ${proposedTime} - ${reason || 'No reason provided'}`
        });
        await application.save();
      }
    } catch (activityErr) {
      console.error('Error logging activity:', activityErr);
    }

    res.json({
      message: 'Reschedule request submitted',
      interview
    });
  } catch (error) {
    console.error('Error requesting reschedule:', error);
    res.status(500).json({ message: 'Error requesting reschedule' });
  }
});

module.exports = router;
