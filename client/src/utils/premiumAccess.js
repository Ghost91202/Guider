/**
 * Premium Access Utility
 * Checks if a user has access to premium features
 */

export const PREMIUM_FEATURES = {
  UNLIMITED_APPLICATIONS: 'unlimited_applications',
  PROFILE_BOOST: 'profile_boost',
  SEE_PROFILE_VIEWS: 'see_profile_views',
  PRIORITY_APPLICATIONS: 'priority_applications',
  AI_RECOMMENDATIONS: 'ai_recommendations',
  RESUME_ANALYSIS: 'resume_analysis',
  SALARY_INSIGHTS: 'salary_insights',
  RECRUITER_MESSAGING: 'recruiter_messaging',
  AUTO_APPLY: 'auto_apply',
  ADVANCED_SEARCH: 'advanced_search'
};

/**
 * Check if user has premium access
 * @param {Object} user - User object with subscriptionPlan property
 * @returns {boolean} - True if user has premium access
 */
export function hasPremiumAccess(user) {
  if (!user) return false;
  return (
    user.subscriptionPlan === 'pro' ||
    user.subscriptionPlan === 'enterprise' ||
    user.subscriptionPlan === 'trial'
  );
}

/**
 * Check if user has access to a specific feature
 * @param {Object} user - User object
 * @param {string} featureName - Feature name from PREMIUM_FEATURES
 * @returns {boolean} - True if user has access
 */
export function hasFeatureAccess(user, featureName) {
  // Free users get limited features
  const freeFeatures = [
    PREMIUM_FEATURES.UNLIMITED_APPLICATIONS === false, // Limited
    PREMIUM_FEATURES.PROFILE_BOOST === false, // Not available
  ];

  if (!hasPremiumAccess(user)) {
    // Only basic features for free users
    return false;
  }

  // All premium features available to pro/enterprise/trial users
  return true;
}

/**
 * Get user's subscription plan display name
 */
export function getPlanDisplayName(subscriptionPlan) {
  const planNames = {
    free: 'Free',
    pro: 'Pro',
    enterprise: 'Enterprise',
    trial: 'Trial (7 Days Free)'
  };
  return planNames[subscriptionPlan] || 'Free';
}

/**
 * Check if user is on trial
 */
export function isOnTrial(user) {
  return user?.subscriptionPlan === 'trial';
}

/**
 * Check if subscription is active
 */
export function isSubscriptionActive(user) {
  return (
    user &&
    (user.subscriptionPlan === 'pro' ||
      user.subscriptionPlan === 'enterprise' ||
      user.subscriptionPlan === 'trial')
  );
}
