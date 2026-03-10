const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');
const {
  activateTrial,
  getTrialStatus,
  getTrialNotificationStatus,
  markNotificationSent,
  expireTrial,
  isTrialExpired
} = require('../utils/trialManager');

/**
 * GET /api/trial/status
 * Get current user's trial status
 */
router.get('/status', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const trialStatus = getTrialStatus(user);
    res.json(trialStatus);
  } catch (error) {
    console.error('Error getting trial status:', error);
    res.status(500).json({ message: 'Error getting trial status' });
  }
});

/**
 * POST /api/trial/activate
 * Activate trial for current user (used during registration)
 */
router.post('/activate', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Only activate if not already on trial or paid plan
    if (user.subscriptionPlan === 'trial' || user.subscriptionPlan === 'pro' || user.subscriptionPlan === 'enterprise') {
      return res.status(400).json({ message: 'User already has an active subscription' });
    }

    const updatedUser = await activateTrial(req.userId);
    const trialStatus = getTrialStatus(updatedUser);

    res.json({
      message: 'Trial activated successfully',
      trialStatus
    });
  } catch (error) {
    console.error('Error activating trial:', error);
    res.status(500).json({ message: 'Error activating trial' });
  }
});

/**
 * POST /api/trial/check-notifications
 * Check and send due trial notifications
 */
router.post('/check-notifications', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if trial has expired
    if (isTrialExpired(user)) {
      await expireTrial(req.userId);
      return res.json({
        notification: null,
        status: 'trial_expired',
        message: 'Trial has expired'
      });
    }

    const notificationType = getTrialNotificationStatus(user);

    if (!notificationType) {
      return res.json({
        notification: null,
        status: 'no_notification',
        message: 'No notification needed at this time'
      });
    }

    // Mark notification as sent
    await markNotificationSent(req.userId, notificationType);

    res.json({
      notification: {
        type: notificationType,
        message: getNotificationMessage(notificationType, user),
        daysRemaining: require('../utils/trialManager').getDaysRemaining(user)
      },
      status: 'notification_sent'
    });
  } catch (error) {
    console.error('Error checking notifications:', error);
    res.status(500).json({ message: 'Error checking notifications' });
  }
});

/**
 * POST /api/trial/extend
 * Extend trial (admin only - for testing or special cases)
 */
router.post('/extend', verifyToken, async (req, res) => {
  try {
    const { days = 7 } = req.body;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.subscriptionPlan !== 'trial') {
      return res.status(400).json({ message: 'User is not on trial' });
    }

    const newExpiryDate = new Date(user.trialExpiryDate);
    newExpiryDate.setDate(newExpiryDate.getDate() + days);

    user.trialExpiryDate = newExpiryDate;
    user.subscriptionExpiry = newExpiryDate;
    await user.save();

    const trialStatus = getTrialStatus(user);

    res.json({
      message: `Trial extended by ${days} days`,
      trialStatus
    });
  } catch (error) {
    console.error('Error extending trial:', error);
    res.status(500).json({ message: 'Error extending trial' });
  }
});

/**
 * Helper function to get notification message
 */
function getNotificationMessage(notificationType, user) {
  const daysRemaining = require('../utils/trialManager').getDaysRemaining(user);

  const messages = {
    '7-day': `You have 7 days left in your trial. Premium features will expire on ${formatDate(user.trialExpiryDate)}.`,
    '3-day': `Only 3 days left in your trial! Premium features expire on ${formatDate(user.trialExpiryDate)}.`,
    '1-day': `Your trial expires tomorrow! Upgrade now to keep using premium features.`,
    'expired': 'Your trial has expired. Upgrade to continue using premium features.'
  };

  return messages[notificationType] || '';
}

/**
 * Helper function to format date
 */
function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

module.exports = router;
