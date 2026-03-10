/**
 * Calculate profile completion percentage based on filled fields
 *
 * Scoring breakdown:
 * - Basic Info (20%): name, email, phone, location, title
 * - Skills (20%): skills/skillsWithExperience
 * - Experience (20%): experience records
 * - Education (15%): education records
 * - Resume (15%): resume uploaded
 * - Preferences (10%): salary, notice period, work mode
 */

function calculateProfileCompletion(user) {
  let completion = 0;

  // Basic Info (20%)
  const basicScore = 20;
  let basicFilled = 0;
  let basicFields = 0;

  if (user.name) basicFilled++;
  basicFields++;

  if (user.email) basicFilled++;
  basicFields++;

  if (user.phone) basicFilled++;
  basicFields++;

  if (user.location) basicFilled++;
  basicFields++;

  if (user.title) basicFilled++;
  basicFields++;

  if (basicFields > 0) {
    completion += (basicFilled / basicFields) * basicScore;
  }

  // Bio (5%)
  if (user.bio && user.bio.trim().length > 0) {
    completion += 5;
  }

  // Skills (20%)
  const skillsScore = 20;
  let hasSkills = false;

  if (user.skills && user.skills.length > 0) {
    hasSkills = true;
  } else if (user.skillsWithExperience && user.skillsWithExperience.length > 0) {
    hasSkills = true;
  }

  if (hasSkills) {
    completion += skillsScore;
  }

  // Experience (20%)
  const experienceScore = 20;
  if (user.experience && user.experience.length > 0) {
    completion += experienceScore;
  }

  // Education (15%)
  const educationScore = 15;
  if (user.education && user.education.length > 0) {
    completion += educationScore;
  }

  // Resume (15%)
  const resumeScore = 15;
  if (user.resume && (user.resume.url || user.resume || typeof user.resume === 'string')) {
    completion += resumeScore;
  }

  // Certifications (5%)
  if (user.certifications && user.certifications.length > 0) {
    completion += 5;
  }

  // Preferences (10%)
  const preferencesScore = 10;
  let prefFilled = 0;
  let prefFields = 0;

  if (user.expectedSalary) prefFilled++;
  prefFields++;

  if (user.noticePeriod && user.noticePeriod !== '30 days') prefFilled++;
  prefFields++;

  if (user.workMode && user.workMode !== 'Flexible') prefFilled++;
  prefFields++;

  if (user.isImmediateJoiner !== undefined) prefFilled++;
  prefFields++;

  if (prefFields > 0) {
    completion += (prefFilled / prefFields) * preferencesScore;
  }

  // Cap at 100%
  return Math.min(Math.round(completion), 100);
}

module.exports = {
  calculateProfileCompletion
};
