/**
 * Job Compatibility Scoring Utility
 * Calculates match score between a candidate profile and a job listing
 */

export const calculateJobCompatibility = (candidateProfile, jobData) => {
  if (!candidateProfile || !jobData) {
    return {
      overallScore: 0,
      skillsMatch: 0,
      experienceMatch: 0,
      locationMatch: 0,
      missingSkills: [],
      matchBreakdown: {},
    };
  }

  const candidateSkills = (candidateProfile.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  const jobSkills = (jobData.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  const candidateExperience = candidateProfile.yearsOfExperience || 0;
  const jobExperience = jobData.requiredExperience || 0;
  const candidateLocation = (candidateProfile.location || '').toLowerCase();
  const jobLocation = (jobData.location || '').toLowerCase();
  const candidatePreferredLocations = (candidateProfile.preferredLocations || '').toLowerCase().split(',').map(l => l.trim()).filter(Boolean);

  // 1. Skills Match (40%)
  let skillsMatched = 0;
  const missingSkills = [];

  jobSkills.forEach((skill) => {
    if (candidateSkills.includes(skill)) {
      skillsMatched++;
    } else {
      missingSkills.push(
        skill.charAt(0).toUpperCase() + skill.slice(1)
      );
    }
  });

  const skillsMatch = jobSkills.length > 0
    ? Math.round((skillsMatched / jobSkills.length) * 100)
    : 100;

  // 2. Experience Match (30%)
  // If candidate has more/equal experience than required: 100%
  // If below by 1-2 years: 70-90%, 3+ years below: 50%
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
    locationMatch = 100; // Remote jobs are flexible for location
  } else if (candidateLocation === jobLocation) {
    locationMatch = 100;
  } else if (candidatePreferredLocations.includes(jobLocation)) {
    locationMatch = 100;
  } else if (candidatePreferredLocations.length > 0) {
    // Partial match if candidate prefers other locations
    locationMatch = 50;
  } else {
    // No location preference specified
    locationMatch = 60;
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
    missingSkills: missingSkills.slice(0, 5), // Top 5 missing skills
    matchBreakdown: {
      skillsMatch,
      experienceMatch,
      locationMatch,
    },
    message: getCompatibilityMessage(overallScore),
  };
};

const getCompatibilityMessage = (score) => {
  if (score >= 90) return 'Excellent match for this opportunity';
  if (score >= 80) return 'Strong match with your profile';
  if (score >= 70) return 'Good match overall';
  if (score >= 60) return 'Reasonable fit for this role';
  if (score >= 50) return 'Some experience gaps to bridge';
  return 'Consider gaining more relevant skills';
};

export const getScoreColor = (score) => {
  if (score >= 85) return 'text-green-600';
  if (score >= 70) return 'text-cyan-600';
  if (score >= 55) return 'text-yellow-600';
  return 'text-orange-600';
};

export const getScoreBgColor = (score) => {
  if (score >= 85) return 'bg-green-50 border-green-200';
  if (score >= 70) return 'bg-cyan-50 border-cyan-200';
  if (score >= 55) return 'bg-yellow-50 border-yellow-200';
  return 'bg-orange-50 border-orange-200';
};
