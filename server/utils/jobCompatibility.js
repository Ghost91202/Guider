/**
 * Server-side Job Compatibility Scoring Utility
 * Calculates match score between a candidate profile and a job listing
 */

const calculateJobCompatibility = (candidateProfile, jobData) => {
  if (!candidateProfile || !jobData) {
    return {
      overallScore: 0,
      skillsMatch: 0,
      experienceMatch: 0,
      locationMatch: 0,
      missingSkills: [],
    };
  }

  const candidateSkills = (candidateProfile.skills && candidateProfile.skills.length > 0)
    ? candidateProfile.skills.map(s => (typeof s === 'string' ? s.toLowerCase() : s))
    : (candidateProfile.skillsWithExperience || [])
      .map(s => (s.skill ? s.skill.toLowerCase() : ''))
      .filter(Boolean);

  const jobSkills = (jobData.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  const candidateExperience = candidateProfile.totalExperienceYears || candidateProfile.yearsOfExperience || 0;
  const jobExperience = jobData.requiredExperience || 0;
  const candidateLocation = (candidateProfile.location || '').toLowerCase();
  const jobLocation = (jobData.location || '').toLowerCase();

  // 1. Skills Match (40%)
  let skillsMatched = 0;
  const missingSkills = [];

  jobSkills.forEach((skill) => {
    if (candidateSkills.includes(skill)) {
      skillsMatched++;
    } else {
      missingSkills.push(skill.charAt(0).toUpperCase() + skill.slice(1));
    }
  });

  const skillsMatch = jobSkills.length > 0
    ? Math.round((skillsMatched / jobSkills.length) * 100)
    : 100;

  // 2. Experience Match (30%)
  let experienceMatch = 100;
  if (candidateExperience < jobExperience) {
    const gap = jobExperience - candidateExperience;
    if (gap === 1) experienceMatch = 90;
    else if (gap === 2) experienceMatch = 75;
    else if (gap >= 3) experienceMatch = 50;
  }

  // 3. Location Match (30%)
  let locationMatch = 0;
  const isRemote = jobLocation.toLowerCase().includes('remote');

  if (isRemote) {
    locationMatch = 100;
  } else if (candidateLocation === jobLocation) {
    locationMatch = 100;
  } else {
    locationMatch = 50;
  }

  // Calculate weighted overall score
  const overallScore = Math.round(
    (skillsMatch * 0.4) + (experienceMatch * 0.3) + (locationMatch * 0.3)
  );

  return {
    overallScore,
    skillsMatch,
    experienceMatch,
    locationMatch,
    missingSkills: missingSkills.slice(0, 5),
  };
};

module.exports = {
  calculateJobCompatibility,
};
