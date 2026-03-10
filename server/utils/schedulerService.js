// Scheduler Service
// Handles automated tasks like job aggregation, AI processing, etc.

const jobAggregationService = require('./jobAggregationService');
const aiJobProcessingService = require('./aiJobProcessingService');
const AggregatedJob = require('../models/AggregatedJob');

class SchedulerService {
  constructor() {
    this.tasks = {};
  }

  // Initialize all scheduled tasks
  initialize() {
    console.log('[Scheduler] Initializing scheduled tasks...');

    // Aggregate jobs every 6 hours (21600000 ms)
    this.scheduleTaskWithInterval('jobAggregation', this.runJobAggregation, 21600000);

    // Process jobs with AI every 12 hours (43200000 ms)
    this.scheduleTaskWithInterval('aiProcessing', this.runAIProcessing, 43200000);

    // Mark expired jobs every 24 hours (86400000 ms)
    this.scheduleTaskWithInterval('expiredJobCheck', this.runExpiredJobCheck, 86400000);

    // Generate job statistics daily
    this.scheduleTaskWithInterval('statisticsGeneration', this.runStatisticsGeneration, 86400000);

    // Cleanup old logs weekly
    this.scheduleTaskWithInterval('logCleanup', this.runLogCleanup, 604800000);

    console.log('[Scheduler] All scheduled tasks initialized');
  }

  // Schedule a task with interval (no external dependencies)
  scheduleTaskWithInterval(taskName, taskFn, intervalMs) {
    // Run immediately on first initialization
    taskFn.bind(this)().catch(err => {
      console.error(`[Scheduler] Error in ${taskName}:`, err.message);
    });

    // Then schedule for regular intervals
    const intervalId = setInterval(() => {
      taskFn.bind(this)().catch(err => {
        console.error(`[Scheduler] Error in ${taskName}:`, err.message);
      });
    }, intervalMs);

    this.tasks[taskName] = { intervalId, interval: intervalMs };
    console.log(`[Scheduler] Task scheduled: ${taskName} every ${Math.round(intervalMs / 1000 / 60)} minutes`);
  }

  // Job aggregation task
  async runJobAggregation() {
    console.log('[Scheduler] Starting job aggregation task...');
    try {
      const results = await jobAggregationService.aggregateAllSources();
      console.log('[Scheduler] Job aggregation completed');
      return results;
    } catch (error) {
      console.error('[Scheduler] Error during job aggregation:', error.message);
    }
  }

  // AI processing task
  async runAIProcessing() {
    console.log('[Scheduler] Starting AI processing task...');
    try {
      const results = await aiJobProcessingService.processAllJobsForAI();
      console.log('[Scheduler] AI processing completed');
      return results;
    } catch (error) {
      console.error('[Scheduler] Error during AI processing:', error.message);
    }
  }

  // Expired job check task
  async runExpiredJobCheck() {
    console.log('[Scheduler] Checking for expired jobs...');
    try {
      const result = await jobAggregationService.markExpiredJobs();
      console.log('[Scheduler] Expired jobs marked:', result.modifiedCount);
      return result;
    } catch (error) {
      console.error('[Scheduler] Error marking expired jobs:', error.message);
    }
  }

  // Statistics generation task
  async runStatisticsGeneration() {
    console.log('[Scheduler] Generating job statistics...');
    try {
      const stats = await jobAggregationService.getAggregationStats();
      console.log('[Scheduler] Statistics generated');
      return stats;
    } catch (error) {
      console.error('[Scheduler] Error generating statistics:', error.message);
    }
  }

  // Log cleanup task
  async runLogCleanup() {
    console.log('[Scheduler] Cleaning up old aggregation logs...');
    try {
      const JobAggregationLog = require('../models/JobAggregationLog');
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const result = await JobAggregationLog.deleteMany({
        createdAt: { $lt: sevenDaysAgo }
      });
      console.log('[Scheduler] Cleanup completed:', result.deletedCount, 'logs deleted');
      return result;
    } catch (error) {
      console.error('[Scheduler] Error during log cleanup:', error.message);
    }
  }

  // Manual trigger for job aggregation (development/admin)
  async triggerJobAggregation() {
    console.log('[Manual] Triggering job aggregation...');
    return await this.runJobAggregation();
  }

  // Manual trigger for AI processing
  async triggerAIProcessing() {
    console.log('[Manual] Triggering AI processing...');
    return await this.runAIProcessing();
  }

  // Stop all scheduled tasks
  stopAll() {
    console.log('[Scheduler] Stopping all scheduled tasks...');
    Object.entries(this.tasks).forEach(([name, { intervalId }]) => {
      clearInterval(intervalId);
      console.log(`[Scheduler] Stopped task: ${name}`);
    });
    this.tasks = {};
  }

  // Get task status
  getStatus() {
    return {
      running: Object.keys(this.tasks).length > 0,
      tasks: Object.keys(this.tasks),
      count: Object.keys(this.tasks).length
    };
  }
}

module.exports = new SchedulerService();
