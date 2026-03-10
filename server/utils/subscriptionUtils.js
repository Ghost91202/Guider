const User = require('../models/User');
const UsageTracking = require('../models/UsageTracking');

/**
 * Subscription utility functions
 */

const PLAN_CONFIG = {
  free: {
    name: 'Free',
    price: 0,
    billingCycle: null,
    candidateFeatures: [
      'basic_job_search',
      'limited_applications',
      'view_job_details',
      'save_jobs'
    ],
    recruiterFeatures: [
      'basic_posting',
      'limited_postings',
      'view_applications',
      'basic_candidate_search'
    ],
    limits: {
      job_applications: 10, // per month
      job_postings: 3, // per month
      saved_jobs: 50,
      saved_searches: 5
    }
  },
  pro: {
    name: 'Pro',
    price: 2999, // in cents
    billingCycle: 'monthly',
    candidateFeatures: [
      'unlimited_applications',
      'profile_boost',
      'profile_views_tracking',
      'priority_applications',
      'ai_recommendations',
      'salary_insights',
      'resume_analysis',
      'recruiter_messaging',
      'job_invitations',
      'advanced_profile'
    ],
    recruiterFeatures: [
      'unlimited_postings',
      'advanced_search',
      'candidate_contact_info',
      'invite_candidates',
      'ai_matching',
      'featured_jobs',
      'basic_analytics',
      'recruiter_messaging'
    ],
    limits: {
      job_applications: null, // unlimited
      job_postings: null, // unlimited
      messages: null, // unlimited
      saved_jobs: 500,
      saved_searches: 50
    }
  },
  enterprise: {
    name: 'Enterprise',
    price: 9999, // in cents
    billingCycle: 'monthly',
    recruiterFeatures: [
      'unlimited_postings',
      'advanced_search',
      'candidate_contact_info',
      'invite_candidates',
      'ai_matching',
      'featured_jobs',
      'bulk_invites',
      'advanced_analytics',
      'company_branding',
      'dedicated_support',
      'recruiter_messaging',
      'hiring_pipeline'
    ],
    limits: {
      job_postings: null,
      messages: null,
      seats: 100 // multiple team members
    }
  }
};

/**
 * Get plan configuration
 */
const getPlanConfig = (planId) => {
  return PLAN_CONFIG[planId] || PLAN_CONFIG.free;
};

/**
 * Check if a feature is available in a plan
 */
const isFeatureInPlan = (features, featureName) => {
  return features && features.includes(featureName);
};

/**
 * Get all available features for a user
 */
const getUserFeatures = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) return [];

    if (user.subscriptionStatus !== 'active' || !isSubscriptionValid(user)) {
      return getPlanConfig('free')[user.role === 'recruiter' ? 'recruiterFeatures' : 'candidateFeatures'];
    }

    const config = getPlanConfig(user.subscriptionPlan);
    const features = user.role === 'recruiter' ? config.recruiterFeatures : config.candidateFeatures;
    return features || [];
  } catch (err) {
    console.error('Error getting user features:', err);
    return [];
  }
};

/**
 * Check if subscription is still valid
 */
const isSubscriptionValid = (user) => {
  if (user.subscriptionStatus !== 'active') return false;
  if (!user.subscriptionExpiry) return true;
  return new Date(user.subscriptionExpiry) > new Date();
};

/**
 * Get remaining usage for free user
 */
const getRemainingUsage = async (userId, usageType) => {
  try {
    const user = await User.findById(userId);
    if (!user) return 0;

    // Premium users have no limits
    if (user.subscriptionPlan !== 'free') {
      return null; // unlimited
    }

    const config = getPlanConfig('free');
    const limit = config.limits[usageType];

    if (!limit) return null; // no limit for this type

    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const usage = await UsageTracking.findOne({
      userId,
      usageType,
      month,
      year
    });

    return limit - (usage?.count || 0);
  } catch (err) {
    console.error('Error getting remaining usage:', err);
    return 0;
  }
};

/**
 * Calculate subscription expiry date
 */
const calculateExpiryDate = (billingCycle = 'monthly') => {
  const now = new Date();
  if (billingCycle === 'yearly') {
    return new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
  }
  return new Date(now.getFullYear(), now.getMonth() + 1, now.getDate());
};

/**
 * Format price for display
 */
const formatPrice = (priceCents, currency = 'usd') => {
  const amount = priceCents / 100;
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  });
  return formatter.format(amount);
};

/**
 * Get subscription status summary
 */
const getSubscriptionSummary = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) return null;

    const config = getPlanConfig(user.subscriptionPlan);
    const isValid = isSubscriptionValid(user);

    return {
      plan: user.subscriptionPlan,
      planName: config.name,
      status: user.subscriptionStatus,
      isActive: isValid,
      expiryDate: user.subscriptionExpiry,
      billingCycle: config.billingCycle,
      price: formatPrice(config.price),
      features: user.role === 'recruiter' ? config.recruiterFeatures : config.candidateFeatures,
      limits: config.limits
    };
  } catch (err) {
    console.error('Error getting subscription summary:', err);
    return null;
  }
};

module.exports = {
  PLAN_CONFIG,
  getPlanConfig,
  isFeatureInPlan,
  getUserFeatures,
  isSubscriptionValid,
  getRemainingUsage,
  calculateExpiryDate,
  formatPrice,
  getSubscriptionSummary
};
