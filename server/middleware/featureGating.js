const User = require('../models/User');
const UsageTracking = require('../models/UsageTracking');

/**
 * Feature gating middleware
 * Checks if user has access to a specific premium feature
 */
const checkFeatureAccess = (requiredPlan, featureName) => {
  return async (req, res, next) => {
    try {
      // User must be authenticated
      if (!req.user || !req.userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      const user = await User.findById(req.userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Check subscription status
      if (user.subscriptionStatus !== 'active') {
        return res.status(403).json({
          message: `This feature requires ${requiredPlan.toUpperCase()} subscription`,
          requiredPlan,
          feature: featureName,
          currentPlan: user.subscriptionPlan
        });
      }

      // Check if plan matches requirement
      const planHierarchy = {
        'free': 0,
        'pro': 1,
        'enterprise': 2
      };

      if (planHierarchy[user.subscriptionPlan] < planHierarchy[requiredPlan]) {
        return res.status(403).json({
          message: `Upgrade to ${requiredPlan.toUpperCase()} to access ${featureName}`,
          requiredPlan,
          feature: featureName,
          currentPlan: user.subscriptionPlan,
          suggestedAction: 'upgrade'
        });
      }

      // Check expiry date
      if (user.subscriptionExpiry && new Date(user.subscriptionExpiry) < new Date()) {
        return res.status(403).json({
          message: 'Your subscription has expired',
          expiredAt: user.subscriptionExpiry,
          suggestedAction: 'renew'
        });
      }

      // Check role-specific access
      if (requiredPlan === 'enterprise' && user.role !== 'recruiter') {
        return res.status(403).json({
          message: 'This feature is only available for recruiters on Enterprise plan',
          feature: featureName
        });
      }

      // User has access
      req.userPlan = user.subscriptionPlan;
      next();
    } catch (err) {
      res.status(500).json({ message: 'Error checking feature access', error: err.message });
    }
  };
};

/**
 * Rate limiting middleware for free users
 */
const checkUsageLimit = (usageType, limit) => {
  return async (req, res, next) => {
    try {
      if (!req.user || !req.userId) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      const user = await User.findById(req.userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Premium users have no limits
      if (user.subscriptionPlan !== 'free') {
        return next();
      }

      // Check usage for free users
      const now = new Date();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();

      let usage = await UsageTracking.findOne({
        userId: req.userId,
        usageType,
        month,
        year
      });

      if (!usage) {
        usage = await UsageTracking.create({
          userId: req.userId,
          usageType,
          count: 0,
          month,
          year,
          resetDate: new Date(year, month, 1)
        });
      }

      if (usage.count >= limit) {
        return res.status(429).json({
          message: `You have reached your monthly limit of ${limit} ${usageType}`,
          limit,
          used: usage.count,
          resetDate: usage.resetDate,
          suggestedAction: 'upgrade',
          nextResetDate: new Date(year, month + 1, 1)
        });
      }

      // Store usage info in request
      req.usage = usage;
      req.remainingUsage = limit - usage.count;
      next();
    } catch (err) {
      res.status(500).json({ message: 'Error checking usage limit', error: err.message });
    }
  };
};

/**
 * Increment usage counter after successful action
 */
const incrementUsage = async (userId, usageType) => {
  try {
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const usage = await UsageTracking.findOneAndUpdate(
      { userId, usageType, month, year },
      { $inc: { count: 1 }, updatedAt: new Date() },
      { new: true }
    );

    return usage;
  } catch (err) {
    console.error('Error incrementing usage:', err);
    throw err;
  }
};

/**
 * Check if user has specific feature access
 */
const hasFeatureAccess = async (userId, requiredPlan) => {
  try {
    const user = await User.findById(userId);
    if (!user) return false;

    if (user.subscriptionStatus !== 'active') return false;

    const planHierarchy = {
      'free': 0,
      'pro': 1,
      'enterprise': 2
    };

    if (planHierarchy[user.subscriptionPlan] < planHierarchy[requiredPlan]) {
      return false;
    }

    if (user.subscriptionExpiry && new Date(user.subscriptionExpiry) < new Date()) {
      return false;
    }

    return true;
  } catch (err) {
    console.error('Error checking feature access:', err);
    return false;
  }
};

module.exports = {
  checkFeatureAccess,
  checkUsageLimit,
  incrementUsage,
  hasFeatureAccess
};
