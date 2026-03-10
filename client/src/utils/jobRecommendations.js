/**
 * Smart Job Recommendation Algorithm
 * Recommends jobs based on candidate profile, skills, and job search history
 */

import { calculateJobCompatibility } from './jobCompatibility';

export const getSmartJobRecommendations = (candidateProfile, allJobs, limit = 8) => {
  if (!candidateProfile || !allJobs || allJobs.length === 0) {
    return [];
  }

  // Calculate compatibility score for each job
  const jobsWithScore = allJobs.map((job) => ({
    ...job,
    compatibility: calculateJobCompatibility(candidateProfile, job),
  }));

  // Sort by compatibility score and other factors
  const recommendedJobs = jobsWithScore
    .sort((a, b) => {
      // Primary sort: compatibility score
      if (a.compatibility.overallScore !== b.compatibility.overallScore) {
        return b.compatibility.overallScore - a.compatibility.overallScore;
      }

      // Secondary sort: recency (newer jobs first)
      const aDate = new Date(a.createdAt || 0);
      const bDate = new Date(b.createdAt || 0);
      return bDate - aDate;
    })
    .slice(0, limit);

  return recommendedJobs;
};

export const getSimilarJobs = (targetJob, allJobs, limit = 5) => {
  if (!targetJob || !allJobs) {
    return [];
  }

  const targetSkills = (targetJob.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
  const targetLocation = (targetJob.location || '').toLowerCase();
  const targetJobType = (targetJob.jobType || '').toLowerCase();

  const similarJobs = allJobs
    .filter((job) => job._id !== targetJob._id) // Exclude the target job
    .map((job) => {
      const jobSkills = (job.skills || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
      const jobLocation = (job.location || '').toLowerCase();
      const jobJobType = (job.jobType || '').toLowerCase();

      // Calculate similarity score
      let similarityScore = 0;

      // Skills similarity (50%)
      const skillIntersection = jobSkills.filter((skill) => targetSkills.includes(skill)).length;
      const skillUnion = new Set([...targetSkills, ...jobSkills]).size;
      const skillsSimilarity = skillUnion > 0 ? (skillIntersection / skillUnion) * 100 : 0;
      similarityScore += skillsSimilarity * 0.5;

      // Location similarity (30%)
      const locationSimilarity = jobLocation === targetLocation ? 100 : 0;
      similarityScore += locationSimilarity * 0.3;

      // Job type similarity (20%)
      const jobTypeSimilarity = jobJobType === targetJobType ? 100 : 0;
      similarityScore += jobTypeSimilarity * 0.2;

      return {
        ...job,
        similarityScore: Math.round(similarityScore),
      };
    })
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, limit);

  return similarJobs;
};

export const getHighMatchJobs = (candidateProfile, allJobs, minScore = 75, limit = 6) => {
  if (!candidateProfile || !allJobs) {
    return [];
  }

  const recommendedJobs = allJobs
    .map((job) => ({
      ...job,
      compatibility: calculateJobCompatibility(candidateProfile, job),
    }))
    .filter((job) => job.compatibility.overallScore >= minScore)
    .sort((a, b) => b.compatibility.overallScore - a.compatibility.overallScore)
    .slice(0, limit);

  return recommendedJobs;
};
