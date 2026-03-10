const JobMatchScore = require('../models/JobMatchScore');
const CandidateProfile = require('../models/CandidateProfile');

/**
 * Job Matching Engine
 * Calculates match score between a candidate and a job
 */

const DEFAULT_WEIGHTS = {
  skillsWeight: 0.4,
  experienceWeight: 0.2,
  locationWeight: 0.15,
  salaryWeight: 0.15,
  jobTypeWeight: 0.1,
};

/**
 * Calculate skills match percentage
 * @param {Array} candidateSkills - Array of candidate's skills
 * @param {Array} requiredSkills - Array of job's required skills
 * @returns {Object} { matchPercentage, matchedSkills, missingSkills }
 */
function calculateSkillsMatch(candidateSkills, requiredSkills) {
  if (!requiredSkills || requiredSkills.length === 0) {
    return { matchPercentage: 100, matchedSkills: [], missingSkills: [] };
  }

  const candidateSkillNames = candidateSkills.map(s => s.skillName.toLowerCase());
  const requiredSkillsLower = requiredSkills.map(s => s.toLowerCase());

  const matchedSkills = requiredSkillsLower.filter(skill =>
    candidateSkillNames.some(cs => cs.includes(skill) || skill.includes(cs))
  );

  const missingSkills = requiredSkillsLower.filter(skill => !matchedSkills.includes(skill));

  const matchPercentage = requiredSkillsLower.length > 0
    ? Math.round((matchedSkills.length / requiredSkillsLower.length) * 100)
    : 100;

  return { matchPercentage, matchedSkills, missingSkills };
}

/**
 * Calculate experience match percentage
 * @param {Number} candidateYears - Candidate's years of experience
 * @param {Number} requiredYears - Job's required years of experience
 * @param {String} candidateLevel - Candidate's experience level
 * @returns {Number} Match percentage
 */
function calculateExperienceMatch(candidateYears, requiredYears, candidateLevel) {
  if (!requiredYears || requiredYears === 0) {
    return 100;
  }

  if (candidateYears >= requiredYears) {
    return 100;
  }

  // Partial credit for some experience
  const match = Math.round((candidateYears / requiredYears) * 100);
  return Math.min(match, 90); // Cap at 90% if experience is lower than required
}

/**
 * Calculate location match percentage
 * @param {Array} candidateLocations - Candidate's preferred locations
 * @param {Array} jobLocations - Job's locations
 * @param {String} jobType - Job type (remote/hybrid/onsite)
 * @returns {Number} Match percentage
 */
function calculateLocationMatch(candidateLocations, jobLocations, jobType) {
  // Remote jobs are always 100% match
  if (jobType === 'remote') {
    return 100;
  }

  if (!jobLocations || jobLocations.length === 0) {
    return 100;
  }

  if (!candidateLocations || candidateLocations.length === 0) {
    return 50; // Partial match if candidate hasn't specified locations
  }

  const jobLocationLower = jobLocations.map(l => l.toLowerCase());
  const preferredLocationsLower = candidateLocations.map(l => l.toLowerCase());

  const matches = jobLocationLower.filter(loc =>
    preferredLocationsLower.some(pl => pl.includes(loc) || loc.includes(pl))
  );

  return Math.round((matches.length / jobLocationLower.length) * 100);
}

/**
 * Calculate salary match percentage
 * @param {Number} candidateExpectedSalary - Candidate's expected salary
 * @param {Object} jobSalaryRange - Job's salary range { min, max }
 * @returns {Number} Match percentage
 */
function calculateSalaryMatch(candidateExpectedSalary, jobSalaryRange) {
  if (!jobSalaryRange || !jobSalaryRange.min || !jobSalaryRange.max) {
    return 100; // No salary info, perfect match
  }

  if (!candidateExpectedSalary || candidateExpectedSalary === 0) {
    return 100; // Candidate hasn't specified salary
  }

  const { min, max } = jobSalaryRange;

  if (candidateExpectedSalary <= max && candidateExpectedSalary >= min) {
    return 100; // Within range
  }

  if (candidateExpectedSalary > max) {
    // Above range, calculate how much above
    const overagePercent = ((candidateExpectedSalary - max) / max) * 100;
    if (overagePercent > 50) return 0; // Too high
    return Math.max(50 - overagePercent / 2, 20);
  }

  if (candidateExpectedSalary < min) {
    // Below range (candidate is fine with less)
    return 100;
  }

  return 50;
}

/**
 * Calculate job type match percentage
 * @param {Array} candidateJobTypes - Candidate's preferred job types
 * @param {String} jobType - Job's type
 * @returns {Number} Match percentage
 */
function calculateJobTypeMatch(candidateJobTypes, jobType) {
  if (!candidateJobTypes || candidateJobTypes.length === 0) {
    return 100;
  }

  if (candidateJobTypes.includes(jobType)) {
    return 100;
  }

  // Partial credit for some overlap
  return 60;
}

/**
 * Main matching function - calculates overall match score
 * @param {Object} candidate - Candidate profile object
 * @param {Object} job - Job object
 * @returns {Object} Match score object
 */
async function calculateJobMatch(candidate, job) {
  try {
    // Calculate individual match percentages
    const skillsMatch = calculateSkillsMatch(
      candidate.skills || [],
      job.requiredSkills || []
    );

    const experienceMatch = calculateExperienceMatch(
      candidate.yearsOfExperience || 0,
      job.minExperience || 0,
      job.experienceLevel
    );

    const locationMatch = calculateLocationMatch(
      candidate.preferredLocations || [],
      job.locations || [],
      job.jobType
    );

    const salaryMatch = calculateSalaryMatch(
      candidate.expectedSalary || 0,
      job.salaryRange || {}
    );

    const jobTypeMatch = calculateJobTypeMatch(
      candidate.preferredJobType || [],
      job.jobType
    );

    // Calculate weighted overall score
    const overallScore = Math.round(
      skillsMatch.matchPercentage * DEFAULT_WEIGHTS.skillsWeight +
      experienceMatch * DEFAULT_WEIGHTS.experienceWeight +
      locationMatch * DEFAULT_WEIGHTS.locationWeight +
      salaryMatch * DEFAULT_WEIGHTS.salaryWeight +
      jobTypeMatch * DEFAULT_WEIGHTS.jobTypeWeight
    );

    return {
      overallScore,
      skillsMatch: skillsMatch.matchPercentage,
      experienceMatch,
      locationMatch,
      salaryMatch,
      jobTypeMatch,
      matchedSkills: skillsMatch.matchedSkills,
      missingSkills: skillsMatch.missingSkills,
      weights: DEFAULT_WEIGHTS,
    };
  } catch (error) {
    console.error('Error calculating job match:', error);
    return { overallScore: 0 };
  }
}

/**
 * Save match score to database
 * @param {String} jobId - Job ID
 * @param {String} candidateId - Candidate ID
 * @param {Object} matchData - Match score data
 */
async function saveMatchScore(jobId, candidateId, matchData) {
  try {
    // Check if score already exists
    let score = await JobMatchScore.findOne({ jobId, candidateId });

    if (score) {
      // Update existing
      Object.assign(score, matchData);
      await score.save();
    } else {
      // Create new
      score = new JobMatchScore({
        jobId,
        candidateId,
        ...matchData,
      });
      await score.save();
    }

    return score;
  } catch (error) {
    console.error('Error saving match score:', error);
    throw error;
  }
}

/**
 * Get cached match score
 * @param {String} jobId - Job ID
 * @param {String} candidateId - Candidate ID
 */
async function getMatchScore(jobId, candidateId) {
  try {
    return await JobMatchScore.findOne({ jobId, candidateId });
  } catch (error) {
    console.error('Error getting match score:', error);
    return null;
  }
}

/**
 * Calculate matches for candidate against all jobs
 * @param {String} candidateId - Candidate ID
 * @param {Array} jobs - Array of job objects
 * @returns {Array} Array of match results
 */
async function calculateBatchMatches(candidateId, jobs) {
  try {
    const candidate = await CandidateProfile.findOne({ userId: candidateId });

    if (!candidate) {
      return [];
    }

    const matches = await Promise.all(
      jobs.map(async (job) => {
        const matchData = await calculateJobMatch(candidate, job);
        return {
          jobId: job._id,
          ...matchData,
        };
      })
    );

    // Save all matches
    await Promise.all(
      matches.map(match =>
        saveMatchScore(match.jobId, candidateId, match)
      )
    );

    return matches;
  } catch (error) {
    console.error('Error in batch matching:', error);
    throw error;
  }
}

module.exports = {
  calculateJobMatch,
  calculateSkillsMatch,
  calculateExperienceMatch,
  calculateLocationMatch,
  calculateSalaryMatch,
  calculateJobTypeMatch,
  saveMatchScore,
  getMatchScore,
  calculateBatchMatches,
  DEFAULT_WEIGHTS,
};
