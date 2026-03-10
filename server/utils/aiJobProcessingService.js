// AI Job Processing Service
// Extracts skills, classifies jobs, and generates insights

const AggregatedJob = require('../models/AggregatedJob');
const CareerRoadmap = require('../models/CareerRoadmap');
const AIRecommendation = require('../models/AIRecommendation');

class AIJobProcessingService {
  // Common skills database
  skillsDatabase = {
    'Backend Development': ['Java', 'Python', 'Node.js', 'Go', 'Ruby', 'PHP', 'Spring Boot', 'Django', 'Express', 'FastAPI'],
    'Frontend Development': ['React', 'Angular', 'Vue.js', 'JavaScript', 'TypeScript', 'CSS', 'HTML', 'Next.js'],
    'Full Stack': ['JavaScript', 'React', 'Node.js', 'MongoDB', 'PostgreSQL', 'Express', 'Next.js'],
    'Data Science': ['Python', 'Machine Learning', 'TensorFlow', 'Pandas', 'NumPy', 'SQL', 'Scikit-learn', 'Deep Learning'],
    'DevOps': ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Terraform', 'Jenkins', 'CI/CD'],
    'Mobile Development': ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Android', 'iOS'],
    'Cloud': ['AWS', 'GCP', 'Azure', 'Docker', 'Kubernetes', 'Serverless']
  };

  jobCategoryKeywords = {
    'Backend Development': ['backend', 'server', 'api', 'database', 'microservices'],
    'Frontend Development': ['frontend', 'ui', 'ux', 'web', 'react', 'angular', 'vue'],
    'Full Stack': ['full stack', 'fullstack', 'both frontend and backend'],
    'Data Science': ['data science', 'machine learning', 'ai', 'analytics', 'data engineer'],
    'DevOps': ['devops', 'infrastructure', 'deployment', 'ci/cd', 'cloud'],
    'Mobile Development': ['mobile', 'ios', 'android', 'flutter', 'react native'],
    'Quality Assurance': ['qa', 'test', 'quality assurance', 'automation testing'],
    'System Design': ['system design', 'architecture', 'scalability']
  };

  // Process a job and extract AI insights
  async processJobForAI(jobId) {
    const job = await AggregatedJob.findById(jobId);
    if (!job) throw new Error('Job not found');

    // Extract skills
    const extractedSkills = this.extractSkills(job.jobDescription);

    // Classify job category
    const category = this.classifyJobCategory(job);

    // Determine experience level
    const experienceLevel = this.determineExperienceLevel(job);

    // Generate job tags
    const jobTags = this.generateJobTags(job, category);

    // Find matching roles
    const rolesMatching = this.findMatchingRoles(extractedSkills, category);

    // Update job with AI extracted data
    job.category = category;
    job.experienceLevel = experienceLevel;
    job.jobTags = jobTags;
    job.skillsRequired = [...new Set([...job.skillsRequired, ...extractedSkills])];
    job.rolesMatching = rolesMatching;
    job.extractionConfidence = this.calculateConfidence(job);
    job.aiProcessedAt = new Date();

    await job.save();

    return {
      category,
      experienceLevel,
      skills: extractedSkills,
      tags: jobTags,
      rolesMatching,
      confidence: job.extractionConfidence
    };
  }

  // Extract skills from job description
  extractSkills(jobDescription) {
    if (!jobDescription) return [];

    const skills = new Set();
    const text = jobDescription.toLowerCase();

    // Check against all known skills
    Object.values(this.skillsDatabase).forEach(skillList => {
      skillList.forEach(skill => {
        if (text.includes(skill.toLowerCase())) {
          skills.add(skill);
        }
      });
    });

    return Array.from(skills);
  }

  // Classify job into a category
  classifyJobCategory(job) {
    const description = (job.jobDescription || job.title || '').toLowerCase();

    for (const [category, keywords] of Object.entries(this.jobCategoryKeywords)) {
      if (keywords.some(keyword => description.includes(keyword))) {
        return category;
      }
    }

    return 'General';
  }

  // Determine experience level required
  determineExperienceLevel(job) {
    const experience = (job.experienceMax + job.experienceMin) / 2;

    if (experience === 0 || experience < 1) return 'entry';
    if (experience < 3) return 'mid';
    if (experience < 7) return 'senior';
    return 'executive';
  }

  // Generate tags for the job
  generateJobTags(job, category) {
    const tags = new Set([category]);

    // Add location type
    if (job.locationType) tags.add(job.locationType);

    // Add job type
    if (job.jobType) tags.add(job.jobType === 'government' ? 'Government' : 'Private');

    // Add skills
    job.skillsRequired.slice(0, 3).forEach(skill => tags.add(skill));

    // Add experience level
    const expLevel = this.determineExperienceLevel(job);
    tags.add(expLevel.charAt(0).toUpperCase() + expLevel.slice(1));

    return Array.from(tags);
  }

  // Find matching job roles
  findMatchingRoles(skills, category) {
    const matches = [];

    for (const [role, roleSkills] of Object.entries(this.skillsDatabase)) {
      const matchingSkills = skills.filter(skill =>
        roleSkills.some(rs => rs.toLowerCase() === skill.toLowerCase())
      );

      const matchPercentage = (matchingSkills.length / roleSkills.length) * 100;

      if (matchPercentage > 20) {
        matches.push({
          role,
          matchPercentage: Math.round(matchPercentage),
          matchingSkills
        });
      }
    }

    return matches
      .sort((a, b) => b.matchPercentage - a.matchPercentage)
      .slice(0, 3)
      .map(m => m.role);
  }

  // Calculate extraction confidence
  calculateConfidence(job) {
    let confidence = 0;

    if (job.category) confidence += 25;
    if (job.skillsRequired.length > 0) confidence += 25;
    if (job.jobDescription && job.jobDescription.length > 100) confidence += 25;
    if (job.experienceMin > 0) confidence += 25;

    return confidence;
  }

  // Generate career roadmap for a job category
  async generateRoadmapForJob(jobId) {
    const job = await AggregatedJob.findById(jobId);
    if (!job) throw new Error('Job not found');

    const category = job.category || this.classifyJobCategory(job);

    // Check if roadmap exists
    let roadmap = await CareerRoadmap.findOne({
      jobRole: category,
      isPublic: true
    });

    if (!roadmap) {
      roadmap = await this.createRoadmap(category, job);
    }

    return roadmap;
  }

  // Create a new roadmap
  async createRoadmap(jobRole, referenceJob) {
    const skills = referenceJob.skillsRequired || [];

    const roadmap = new CareerRoadmap({
      roadmapId: `roadmap-${jobRole.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}`,
      jobRole,
      description: `Complete preparation guide for ${jobRole} role`,
      skillsRequired: skills,
      technologiesRequired: skills,
      stages: this.generateRoadmapStages(jobRole, skills),
      estimatedDuration: this.estimateDuration(skills.length),
      isPublic: true,
      createdBy: null,
      lastUpdated: new Date()
    });

    await roadmap.save();
    return roadmap;
  }

  // Generate learning stages for a roadmap
  generateRoadmapStages(jobRole, skills) {
    return [
      {
        stageNumber: 1,
        stageName: 'Fundamentals',
        description: `Learn core concepts for ${jobRole}`,
        duration: 4,
        skills: skills.slice(0, 2),
        learningResources: []
      },
      {
        stageNumber: 2,
        stageName: 'Core Technologies',
        description: 'Master the main technologies',
        duration: 6,
        skills: skills.slice(2, 5),
        learningResources: []
      },
      {
        stageNumber: 3,
        stageName: 'Advanced Skills',
        description: 'Learn advanced concepts and patterns',
        duration: 4,
        skills: skills.slice(5),
        learningResources: []
      },
      {
        stageNumber: 4,
        stageName: 'Real Projects',
        description: 'Build production-ready projects',
        duration: 6,
        skills: skills,
        learningResources: []
      },
      {
        stageNumber: 5,
        stageName: 'Interview Prep',
        description: 'Prepare for interviews specific to this role',
        duration: 4,
        skills: skills,
        learningResources: []
      }
    ];
  }

  // Estimate learning duration based on skills count
  estimateDuration(skillCount) {
    return 10 + (skillCount * 2); // Base 10 weeks + 2 weeks per skill
  }

  // Process all jobs for AI insights
  async processAllJobsForAI() {
    const jobs = await AggregatedJob.find({ aiProcessedAt: null, isActive: true }).limit(100);

    const results = {
      processed: 0,
      roadmapsGenerated: 0,
      failed: 0,
      errors: []
    };

    for (const job of jobs) {
      try {
        // Process job for AI insights
        await this.processJobForAI(job._id);
        results.processed++;

        // Generate roadmap for the job role
        try {
          await this.generateRoadmapForJob(job._id);
          results.roadmapsGenerated++;
        } catch (roadmapError) {
          console.warn(`[AI Service] Could not generate roadmap for job ${job._id}:`, roadmapError.message);
        }
      } catch (error) {
        results.failed++;
        results.errors.push({
          jobId: job._id,
          error: error.message
        });
      }
    }

    return results;
  }

  // Generate AI recommendations for a user
  async generateRecommendationsForUser(userId, userProfile) {
    // In production, this would use ML for advanced recommendations
    // For now, we'll use rule-based recommendations

    const recommendations = [];

    // Recommend coding problems
    if (!userProfile.codingLevel || userProfile.codingLevel === 'beginner') {
      recommendations.push({
        userId,
        recommendationType: 'coding-problem',
        reason: 'Improve coding fundamentals',
        skillImportance: 'critical'
      });
    }

    // Recommend interview prep
    if (userProfile.targetRole) {
      recommendations.push({
        userId,
        recommendationType: 'interview-question',
        targetJobRole: userProfile.targetRole,
        reason: 'Prepare for role-specific interviews',
        skillImportance: 'critical'
      });
    }

    // Recommend roadmap
    if (userProfile.targetRole) {
      const roadmap = await CareerRoadmap.findOne({ jobRole: userProfile.targetRole });
      if (roadmap) {
        recommendations.push({
          userId,
          recommendationType: 'roadmap',
          itemId: roadmap._id,
          itemTitle: roadmap.jobRole,
          reason: `Structured path to become ${userProfile.targetRole}`,
          skillImportance: 'critical'
        });
      }
    }

    // Save recommendations
    for (const rec of recommendations) {
      await AIRecommendation.create(rec);
    }

    return recommendations;
  }
}

module.exports = new AIJobProcessingService();
