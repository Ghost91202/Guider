/**
 * API Cache Manager
 * Prevents redundant API calls by caching responses
 */

class APICache {
  constructor() {
    this.cache = new Map();
    this.timers = new Map();
  }

  /**
   * Get cached data if available and not expired
   */
  get(key) {
    const cached = this.cache.get(key);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
    // Remove expired cache
    this.cache.delete(key);
    return null;
  }

  /**
   * Set cache with TTL (time to live in ms)
   */
  set(key, data, ttl = 300000) { // Default 5 minutes
    // Clear existing timer
    if (this.timers.has(key)) {
      clearTimeout(this.timers.get(key));
    }

    this.cache.set(key, {
      data,
      expiresAt: Date.now() + ttl
    });

    // Auto-clear after TTL
    const timer = setTimeout(() => {
      this.cache.delete(key);
      this.timers.delete(key);
    }, ttl);

    this.timers.set(key, timer);
  }

  /**
   * Clear specific cache
   */
  clear(key) {
    if (this.timers.has(key)) {
      clearTimeout(this.timers.get(key));
      this.timers.delete(key);
    }
    this.cache.delete(key);
  }

  /**
   * Clear all cache
   */
  clearAll() {
    this.timers.forEach(timer => clearTimeout(timer));
    this.cache.clear();
    this.timers.clear();
  }
}

// Global cache instance
const apiCache = new APICache();

export default apiCache;

// Cache keys
export const CACHE_KEYS = {
  USER_PROFILE: 'user_profile',
  SUBSCRIPTION_STATUS: 'subscription_status',
  TRIAL_STATUS: 'trial_status',
  JOB_PLANS: 'job_plans',
  SEARCH_RESULTS: (query) => `search_results_${query}`,
  JOB_DETAIL: (id) => `job_detail_${id}`,
  COMPANY_DETAIL: (id) => `company_detail_${id}`
};

// Cache TTL (time to live)
export const CACHE_TTL = {
  SHORT: 60000,      // 1 minute
  MEDIUM: 300000,    // 5 minutes
  LONG: 900000       // 15 minutes
};
