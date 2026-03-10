const express = require('express');
const { verifyToken } = require('../middleware/auth');
const CandidateNotification = require('../models/CandidateNotification');
const {
  getUnreadNotifications,
  getNotifications,
  markAsRead,
  markMultipleAsRead,
  deleteNotification
} = require('../utils/notificationUtils');

const router = express.Router();

/**
 * GET /api/notifications
 * Get all notifications for authenticated user
 */
router.get('/', verifyToken, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const result = await getNotifications(req.userId, parseInt(page), parseInt(limit));
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching notifications', error: err.message });
  }
});

/**
 * GET /api/notifications/unread
 * Get unread notifications only
 */
router.get('/unread', verifyToken, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const notifications = await getUnreadNotifications(req.userId, parseInt(limit));
    const unreadCount = notifications.length;

    res.json({
      notifications,
      unreadCount
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching unread notifications', error: err.message });
  }
});

/**
 * GET /api/notifications/count
 * Get unread notification count
 */
router.get('/count', verifyToken, async (req, res) => {
  try {
    const count = await CandidateNotification.countDocuments({
      candidateId: req.userId,
      isRead: false,
      expiresAt: { $gt: new Date() }
    });

    res.json({ unreadCount: count });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching notification count', error: err.message });
  }
});

/**
 * PATCH /api/notifications/:notificationId/read
 * Mark a specific notification as read
 */
router.patch('/:notificationId/read', verifyToken, async (req, res) => {
  try {
    const notificationId = req.params.notificationId;

    // Verify ownership
    const notification = await CandidateNotification.findById(notificationId);
    if (!notification || notification.candidateId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const updated = await markAsRead(notificationId);
    res.json({ message: 'Notification marked as read', notification: updated });
  } catch (err) {
    res.status(500).json({ message: 'Error updating notification', error: err.message });
  }
});

/**
 * PATCH /api/notifications/read-all
 * Mark all unread notifications as read
 */
router.patch('/read-all', verifyToken, async (req, res) => {
  try {
    const result = await CandidateNotification.updateMany(
      {
        candidateId: req.userId,
        isRead: false
      },
      {
        isRead: true,
        readAt: new Date()
      }
    );

    res.json({
      message: 'All notifications marked as read',
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    res.status(500).json({ message: 'Error updating notifications', error: err.message });
  }
});

/**
 * POST /api/notifications/read-multiple
 * Mark multiple notifications as read
 */
router.post('/read-multiple', verifyToken, async (req, res) => {
  try {
    const { notificationIds } = req.body;

    if (!Array.isArray(notificationIds) || notificationIds.length === 0) {
      return res.status(400).json({ message: 'No notification IDs provided' });
    }

    // Verify all belong to user
    const notifications = await CandidateNotification.find({
      _id: { $in: notificationIds },
      candidateId: req.userId
    });

    if (notifications.length !== notificationIds.length) {
      return res.status(403).json({ message: 'Some notifications do not belong to user' });
    }

    const result = await markMultipleAsRead(notificationIds);
    res.json({
      message: 'Notifications marked as read',
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    res.status(500).json({ message: 'Error updating notifications', error: err.message });
  }
});

/**
 * DELETE /api/notifications/:notificationId
 * Delete a notification
 */
/**
 * GET /api/notifications/job-match
 * Get job match notifications
 */
router.get('/job-match', verifyToken, async (req, res) => {
  try {
    const notifications = await CandidateNotification.find({
      candidateId: req.userId,
      type: { $in: ['high_match_job', 'auto_apply_success'] },
      read: false
    })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({ notifications });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching job match notifications', error: err.message });
  }
});

router.delete('/:notificationId', verifyToken, async (req, res) => {
  try {
    const notificationId = req.params.notificationId;

    // Verify ownership
    const notification = await CandidateNotification.findById(notificationId);
    if (!notification || notification.candidateId.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    await deleteNotification(notificationId);
    res.json({ message: 'Notification deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting notification', error: err.message });
  }
});

/**
 * DELETE /api/notifications/delete-all
 * Delete all notifications
 */
router.delete('/delete-all', verifyToken, async (req, res) => {
  try {
    const result = await CandidateNotification.deleteMany({
      candidateId: req.userId
    });

    res.json({
      message: 'All notifications deleted',
      deletedCount: result.deletedCount
    });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting notifications', error: err.message });
  }
});

module.exports = router;
