/**
 * Trial Manager Utility
 * Handles all trial subscription logic including activation, expiry, and notifications
 */

const User = require('../models/User');

/**
 * Activate trial for a new user
 * Sets trial start date to now and expiry date to 30 days from now
 * @param {string} userId - User ID
 * @param {Date} startDate - Optional custom start date (defaults to now)
 * @returns {Promise<Object>} Updated user object
 */
async function activateTrial(userId, startDate = null) {
  const now = startDate || new Date();
  const expiryDate = new Date(now);
  expiryDate.setDate(expiryDate.getDate() + 30); // 30-day trial

  const user = await User.findByIdAndUpdate(
    userId,
    {
      subscriptionPlan: 'trial',
      subscriptionStatus: 'active',
      trialStartDate: now,
      trialExpiryDate: expiryDate,
      subscriptionExpiry: expiryDate,
      trialNotificationsSent: []
    },
    { new: true }
  );

  return user;
}

/**
 * Check if trial has expired
 * @param {Object} user - User object
 * @returns {boolean} True if trial expired
 */
function isTrialExpired(user) {
  if (user.subscriptionPlan !== 'trial') {
    return false;
  }

  if (!user.trialExpiryDate) {
    return true;
  }

  return new Date() > new Date(user.trialExpiryDate);
}

/**
 * Get days remaining in trial
 * @param {Object} user - User object
 * @returns {number} Days remaining (0 if expired, null if not on trial)
 */
function getDaysRemaining(user) {
  if (user.subscriptionPlan !== 'trial' || !user.trialExpiryDate) {
    return null;
  }

  if (isTrialExpired(user)) {
    return 0;
  }

  const now = new Date();
  const expiry = new Date(user.trialExpiryDate);
  const daysMs = expiry.getTime() - now.getTime();
  const days = Math.ceil(daysMs / (1000 * 60 * 60 * 24));

  return Math.max(0, days);
}

/**
 * Get trial notification status
 * Determines which notification (7-day, 3-day, 1-day) should be sent
 * @param {Object} user - User object
 * @returns {string|null} 'expired', '1-day', '3-day', '7-day', or null
 */
function getTrialNotificationStatus(user) {
  if (user.subscriptionPlan !== 'trial') {
    return null;
  }

  const notificationsSent = user.trialNotificationsSent || [];
  const daysRemaining = getDaysRemaining(user);

  if (daysRemaining === null) {
    return null;
  }

  if (daysRemaining === 0) {
    return 'expired';
  }

  if (daysRemaining === 1 && !notificationsSent.includes('1-day')) {
    return '1-day';
  }

  if (daysRemaining <= 3 && daysRemaining > 1 && !notificationsSent.includes('3-day')) {
    return '3-day';
  }

  if (daysRemaining <= 7 && daysRemaining > 3 && !notificationsSent.includes('7-day')) {
    return '7-day';
  }

  return null;
}

/**
 * Mark trial notification as sent
 * @param {string} userId - User ID
 * @param {string} notificationType - '7-day', '3-day', or '1-day'
 * @returns {Promise<Object>} Updated user object
 */
async function markNotificationSent(userId, notificationType) {
  const user = await User.findById(userId);

  if (!user.trialNotificationsSent) {
    user.trialNotificationsSent = [];
  }

  if (!user.trialNotificationsSent.includes(notificationType)) {
    user.trialNotificationsSent.push(notificationType);
    await user.save();
  }

  return user;
}

/**
 * Expire trial and downgrade to free plan
 * @param {string} userId - User ID
 * @returns {Promise<Object>} Updated user object
 */
async function expireTrial(userId) {
  const user = await User.findByIdAndUpdate(
    userId,
    {
      subscriptionPlan: 'free',
      subscriptionStatus: 'expired',
      subscriptionExpiry: new Date()
    },
    { new: true }
  );

  return user;
}

/**
 * Get trial status for a user
 * Returns comprehensive trial information
 * @param {Object} user - User object
 * @returns {Object} Trial status object
 */
function getTrialStatus(user) {
  if (user.subscriptionPlan !== 'trial') {
    return {
      onTrial: false,
      plan: user.subscriptionPlan
    };
  }

  const daysRemaining = getDaysRemaining(user);
  const expired = isTrialExpired(user);

  return {
    onTrial: true,
    expired,
    daysRemaining,
    startDate: user.trialStartDate,
    expiryDate: user.trialExpiryDate,
    notificationsSent: user.trialNotificationsSent || [],
    nextNotification: getTrialNotificationStatus(user)
  };
}

module.exports = {
  activateTrial,
  isTrialExpired,
  getDaysRemaining,
  getTrialNotificationStatus,
  markNotificationSent,
  expireTrial,
  getTrialStatus
};
