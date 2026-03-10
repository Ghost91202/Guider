/**
 * Trial Checker Utility - Client Side
 * Provides utility functions to check trial status on the client
 */
// @ts-nocheck

/**
 * Check if a user object is on an active trial
 * @param {Object} user - User object from API
 * @returns {boolean} True if user is on active trial
 */
export function isOnActiveTrial(user) {
  // @ts-ignore - user object may have dynamic properties from API
  if (!user || !user.subscriptionPlan) {
    return false;
  }

  // @ts-ignore
  if (user.subscriptionPlan !== 'trial') {
    return false;
  }

  // @ts-ignore
  if (!user.trialExpiryDate) {
    return false;
  }

  const now = new Date();
  // @ts-ignore
  const expiryDate = new Date(user.trialExpiryDate);

  return now < expiryDate;
}

/**
 * Get days remaining in trial
 * @param {Object} user - User object from API
 * @returns {number|null} Days remaining or null if not on trial
 */
export function getDaysRemaining(user) {
  // @ts-ignore - user object may have dynamic properties from API
  if (!user || user.subscriptionPlan !== 'trial' || !user.trialExpiryDate) {
    return null;
  }

  const now = new Date();
  // @ts-ignore
  const expiryDate = new Date(user.trialExpiryDate);

  if (now > expiryDate) {
    return 0;
  }

  const daysMs = expiryDate.getTime() - now.getTime();
  const days = Math.ceil(daysMs / (1000 * 60 * 60 * 24));

  return Math.max(0, days);
}

/**
 * Get trial status message for UI display
 * @param {Object} user - User object from API
 * @returns {string|null} Status message or null if not on trial
 */
export function getTrialStatusMessage(user) {
  // @ts-ignore - user object may have dynamic properties from API
  if (!user || user.subscriptionPlan !== 'trial') {
    return null;
  }

  const daysRemaining = getDaysRemaining(user);

  if (daysRemaining === null) {
    return 'Trial information unavailable';
  }

  if (daysRemaining === 0) {
    return 'Your trial has expired';
  }

  if (daysRemaining === 1) {
    return '1 day left in your trial';
  }

  return `${daysRemaining} days left in your trial`;
}

/**
 * Check if feature is available for user
 * Premium features available only during active trial or pro/enterprise plan
 * @param {Object} user - User object from API
 * @param {string} featureName - Name of the feature to check
 * @returns {boolean} True if feature is available
 */
export function isFeatureAvailable(user, featureName) {
  if (!user) {
    return false;
  }

  // These features are available to pro and enterprise users
  const premiumFeatures = [
    'autoApply',
    'advancedSearch',
    'savedSearches',
    'jobRecommendations',
    'candidateBoost',
    'resumeAnalysis'
  ];

  if (!premiumFeatures.includes(featureName)) {
    // Non-premium feature available to all
    return true;
  }

  // @ts-ignore - user object may have dynamic properties from API
  // Premium feature available if on trial or pro/enterprise
  return isOnActiveTrial(user) || user.subscriptionPlan === 'pro' || user.subscriptionPlan === 'enterprise';
}

/**
 * Get trial progress as percentage
 * @param {Object} user - User object from API
 * @returns {number|null} Progress percentage (0-100) or null if not on trial
 */
export function getTrialProgress(user) {
  // @ts-ignore - user object may have dynamic properties from API
  if (!user || user.subscriptionPlan !== 'trial') {
    return null;
  }

  // @ts-ignore
  if (!user.trialStartDate || !user.trialExpiryDate) {
    return null;
  }

  // @ts-ignore
  const startDate = new Date(user.trialStartDate);
  // @ts-ignore
  const expiryDate = new Date(user.trialExpiryDate);
  const now = new Date();

  const totalMs = expiryDate.getTime() - startDate.getTime();
  const elapsedMs = now.getTime() - startDate.getTime();

  const progress = Math.floor((elapsedMs / totalMs) * 100);

  return Math.max(0, Math.min(100, progress));
}

/**
 * Get color coding for trial status
 * @param {Object} user - User object from API
 * @returns {string} Color class name for Tailwind (e.g., 'green', 'yellow', 'red')
 */
export function getTrialStatusColor(user) {
  const daysRemaining = getDaysRemaining(user);

  if (daysRemaining === null || daysRemaining === 0) {
    return 'red';
  }

  if (daysRemaining <= 3) {
    return 'red';
  }

  if (daysRemaining <= 7) {
    return 'yellow';
  }

  return 'green';
}
