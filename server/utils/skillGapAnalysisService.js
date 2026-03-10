// Skill Gap Analysis Service
// Analyzes candidate skills vs job requirements

const SkillGapAnalysis = require('../models/SkillGapAnalysis');
const AggregatedJob = require('../models/AggregatedJob');
const User = require('../models/User');

class SkillGapAnalysisService {
  // Common learning time estimates (in hours)
  skillLearningTime = {
    'JavaScript': 100,
    'React': 80,
    'Node.js': 100,
    'Python': 120,
    'Java': 150,
    'SQL': 60,
    'MongoDB': 50,
    'Docker': 40,
    'Kubernetes': 60,
    'AWS': 100,
    'GCP': 100,
    'Azure': 100,
    'TypeScript': 40,
    'Vue.js': 70,
    'Angular': 120,
    'Machine Learning': 200,
    'TensorFlow': 150,
    'Spring Boot': 80,
    'Express': 60,
    'FastAPI': 50,
    'Testing': 60,
    'System Design': 100,
    'Data Structures': 80,
    'Algorithms': 100
  };

  skillImportance = {
    'critical': { value: 3, label: 'Critical' },
    'important': { value: 2, label: 'Important' },
    'nice-to-have': { value: 1, label: 'Nice to Have' }
  };

  // Analyze skill gap for a job
  async analyzeSkillGapForJob(userId, jobId) {
    const user = await User.findById(userId);
    const job = await AggregatedJob.findById(jobId);

    if (!user || !job) throw new Error('User or job not found');

    // Get candidate skills from profile
    const candidateSkills = this.extractCandidateSkills(user);

    // Get required skills from job
    const requiredSkills = this.extractRequiredSkills(job);

    // Calculate gap
    const gap = this.calculateGap(candidateSkills, requiredSkills);

    // Create analysis
    const analysis = new SkillGapAnalysis({
      userId,
      jobId,
      targetRole: job.category || job.title,
      candidateSkills,
      requiredSkills,
      missingSkills: gap.missingSkills,
      surplusSkills: gap.surplusSkills,
      readinessScore: gap.readinessScore,
      readinessLevel: this.determineReadinessLevel(gap.readinessScore),
      estimatedPreparationWeeks: gap.estimatedWeeks,
      gapPercentage: gap.gapPercentage,
      recommendations: gap.recommendations,
      analysisType: 'job-specific'
    });

    await analysis.save();
    return analysis;
  }

  // Analyze skill gap for a job role
  async analyzeSkillGapForRole(userId, targetRole) {
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');

    const candidateSkills = this.extractCandidateSkills(user);

    // Get typical skills required for role
    const roleSkills = this.getSkillsForRole(targetRole);

    // Calculate gap
    const gap = this.calculateGap(candidateSkills, roleSkills);

    // Create analysis
    const analysis = new SkillGapAnalysis({
      userId,
      targetRole,
      candidateSkills,
      requiredSkills: roleSkills,
      missingSkills: gap.missingSkills,
      surplusSkills: gap.surplusSkills,
      readinessScore: gap.readinessScore,
      readinessLevel: this.determineReadinessLevel(gap.readinessScore),
      estimatedPreparationWeeks: gap.estimatedWeeks,
      gapPercentage: gap.gapPercentage,
      recommendations: gap.recommendations,
      analysisType: 'role-based'
    });

    await analysis.save();
    return analysis;
  }

  // Extract candidate skills from user profile
  extractCandidateSkills(user) {
    const skills = [];

    // Extract from resume/profile skills
    if (user.skills) {
      user.skills.forEach(skill => {
        skills.push({
          skill,
          proficiency: 'intermediate',
          yearsOfExperience: 1,
          lastUsed: new Date()
        });
      });
    }

    // Extract from experiences
    if (user.experiences && Array.isArray(user.experiences)) {
      user.experiences.forEach(exp => {
        if (exp.skills) {
          exp.skills.forEach(skill => {
            const existing = skills.find(s => s.skill === skill);
            if (existing) {
              existing.yearsOfExperience++;
            } else {
              skills.push({
                skill,
                proficiency: 'intermediate',
                yearsOfExperience: 1,
                lastUsed: exp.endDate || new Date()
              });
            }
          });
        }
      });
    }

    return skills;
  }

  // Extract required skills from job
  extractRequiredSkills(job) {
    const skills = [];

    // Get required skills
    const requiredSkills = job.skillsRequired || [];

    // Categorize by importance
    const criticalSkills = requiredSkills.slice(0, Math.ceil(requiredSkills.length / 2));
    const importantSkills = requiredSkills.slice(Math.ceil(requiredSkills.length / 2));

    criticalSkills.forEach(skill => {
      skills.push({
        skill,
        importance: 'critical',
        level: job.experienceLevel === 'entry' ? 'beginner' : 'intermediate'
      });
    });

    importantSkills.forEach(skill => {
      skills.push({
        skill,
        importance: 'important',
        level: 'beginner'
      });
    });

    return skills;
  }

  // Get typical skills for a job role
  getSkillsForRole(role) {
    const roleSkillsMap = {
      'Frontend Developer': [
        { skill: 'JavaScript', importance: 'critical', level: 'advanced' },
        { skill: 'React', importance: 'critical', level: 'advanced' },
        { skill: 'HTML/CSS', importance: 'critical', level: 'advanced' },
        { skill: 'TypeScript', importance: 'important', level: 'intermediate' },
        { skill: 'Redux', importance: 'important', level: 'intermediate' }
      ],
      'Backend Developer': [
        { skill: 'Java/Python/Go', importance: 'critical', level: 'advanced' },
        { skill: 'SQL/Databases', importance: 'critical', level: 'advanced' },
        { skill: 'APIs/REST', importance: 'critical', level: 'advanced' },
        { skill: 'Docker', importance: 'important', level: 'intermediate' },
        { skill: 'System Design', importance: 'important', level: 'intermediate' }
      ],
      'Full Stack Developer': [
        { skill: 'JavaScript', importance: 'critical', level: 'advanced' },
        { skill: 'React', importance: 'critical', level: 'advanced' },
        { skill: 'Node.js', importance: 'critical', level: 'advanced' },
        { skill: 'Database', importance: 'critical', level: 'advanced' },
        { skill: 'Deployment', importance: 'important', level: 'intermediate' }
      ],
      'Data Scientist': [
        { skill: 'Python', importance: 'critical', level: 'advanced' },
        { skill: 'Machine Learning', importance: 'critical', level: 'advanced' },
        { skill: 'SQL', importance: 'critical', level: 'advanced' },
        { skill: 'Statistics', importance: 'important', level: 'advanced' },
        { skill: 'TensorFlow', importance: 'important', level: 'intermediate' }
      ],
      'DevOps Engineer': [
        { skill: 'Docker', importance: 'critical', level: 'advanced' },
        { skill: 'Kubernetes', importance: 'critical', level: 'advanced' },
        { skill: 'AWS/Cloud', importance: 'critical', level: 'advanced' },
        { skill: 'CI/CD', importance: 'critical', level: 'advanced' },
        { skill: 'Linux', importance: 'important', level: 'advanced' }
      ]
    };

    return roleSkillsMap[role] || [];
  }

  // Calculate skill gap
  calculateGap(candidateSkills, requiredSkills) {
    const candidateSkillNames = candidateSkills.map(s => s.skill.toLowerCase());
    const missingSkills = [];
    const surplusSkills = [...candidateSkillNames];
    let totalImportance = 0;
    let missingImportance = 0;

    requiredSkills.forEach(req => {
      const found = candidateSkills.find(c => c.skill.toLowerCase() === req.skill.toLowerCase());

      if (!found) {
        missingSkills.push({
          skill: req.skill,
          importance: req.importance,
          requiredLevel: req.level,
          priority: this.skillImportance[req.importance]?.value || 1,
          estimatedLearningTime: this.skillLearningTime[req.skill] || 60,
          recommendedResources: this.getResourcesForSkill(req.skill)
        });
        missingImportance += this.skillImportance[req.importance]?.value || 1;
      } else {
        // Remove from surplus
        const idx = surplusSkills.indexOf(req.skill.toLowerCase());
        if (idx > -1) surplusSkills.splice(idx, 1);
      }

      totalImportance += this.skillImportance[req.importance]?.value || 1;
    });

    const readinessPercentage = totalImportance > 0
      ? Math.round(((totalImportance - missingImportance) / totalImportance) * 100)
      : 0;

    const totalLearningHours = missingSkills.reduce((sum, skill) => sum + skill.estimatedLearningTime, 0);
    const estimatedWeeks = Math.ceil(totalLearningHours / 20); // Assuming 20 hours/week study

    return {
      missingSkills,
      surplusSkills,
      readinessScore: readinessPercentage,
      gapPercentage: 100 - readinessPercentage,
      estimatedWeeks,
      recommendations: this.generateRecommendations(missingSkills)
    };
  }

  // Determine readiness level
  determineReadinessLevel(score) {
    if (score < 30) return 'not-ready';
    if (score < 60) return 'partially-ready';
    if (score < 90) return 'ready';
    return 'over-qualified';
  }

  // Get resources for learning a skill
  getResourcesForSkill(skill) {
    const resources = {
      'JavaScript': [
        { title: 'JavaScript.info', type: 'tutorial', url: 'https://javascript.info' },
        { title: 'Eloquent JavaScript', type: 'book', url: 'https://eloquentjavascript.net' }
      ],
      'React': [
        { title: 'React Official Docs', type: 'documentation', url: 'https://react.dev' },
        { title: 'React Complete Guide', type: 'course', url: 'https://udemy.com' }
      ],
      'Python': [
        { title: 'Python Tutorial', type: 'tutorial', url: 'https://python.org' },
        { title: 'Python for Everyone', type: 'course', url: 'https://coursera.org' }
      ]
    };

    return resources[skill] || [];
  }

  // Generate recommendations
  generateRecommendations(missingSkills) {
    const recommendations = [];

    // Sort by priority
    missingSkills.sort((a, b) => b.priority - a.priority);

    // Top 3 critical skills
    missingSkills
      .filter(s => s.importance === 'critical')
      .slice(0, 3)
      .forEach(skill => {
        recommendations.push(`Focus on ${skill.skill} (${skill.estimatedLearningTime} hours)`);
      });

    if (missingSkills.some(s => s.importance === 'critical')) {
      recommendations.push('Complete critical skills first before important ones');
    }

    if (missingSkills.length > 5) {
      recommendations.push('This role has significant skill gaps. Consider finding a mentorship or guided course.');
    } else if (missingSkills.length > 0) {
      const weeks = missingSkills.reduce((sum, s) => sum + s.estimatedLearningTime, 0) / 20;
      recommendations.push(`Estimated preparation time: ${Math.ceil(weeks)} weeks`);
    }

    return recommendations;
  }

  // Get or create skill gap analysis
  async getOrCreateAnalysis(userId, jobId) {
    let analysis = await SkillGapAnalysis.findOne({ userId, jobId });

    if (!analysis) {
      analysis = await this.analyzeSkillGapForJob(userId, jobId);
    }

    return analysis;
  }
}

module.exports = new SkillGapAnalysisService();
