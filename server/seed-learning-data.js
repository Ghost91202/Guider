const {
  LearningRoadmap,
  JobSkillRequirements,
  CompanyInterviewGuide
} = require('./models/LearningModels');

const seedLearningData = async () => {
  try {
    console.log('🌱 Starting to seed learning data...');

    // ==================== LEARNING ROADMAPS ====================
    const roadmaps = [
      {
        jobRole: 'Backend Developer',
        title: 'Backend Development Roadmap',
        description: 'Master backend systems',
        stages: [
          {
            stageId: 1,
            name: 'Fundamentals',
            duration: '4 weeks',
            skills: ['REST APIs', 'Database Design'],
            resources: [],
            challenges: ['Build a Todo API']
          }
        ]
      }
    ];

    await LearningRoadmap.deleteMany({});
    await LearningRoadmap.insertMany(roadmaps);
    console.log('✅ Roadmaps seeded');

    // ==================== JOB SKILL REQUIREMENTS ====================
    const skillReqs = [
      {
        jobRole: 'Backend Developer',
        requiredSkills: ['Data Structures', 'System Design'],
        optionalSkills: ['DevOps'],
        experienceLevel: 'Mid-Level'
      }
    ];

    await JobSkillRequirements.deleteMany({});
    await JobSkillRequirements.insertMany(skillReqs);
    console.log('✅ Job skill requirements seeded');

    // ==================== COMPANY INTERVIEW GUIDES ====================
    const guides = [
      {
        companyName: 'Google',
        interviewStages: ['Phone Screen', 'Technical'],
        commonQuestions: ['Algorithm challenge'],
        preparationTips: ['Practice problems'],
        difficultyLevel: 'Hard'
      }
    ];

    await CompanyInterviewGuide.deleteMany({});
    await CompanyInterviewGuide.insertMany(guides);
    console.log('✅ Company guides seeded');

    console.log('✨ All learning data seeded!');
    return true;
  } catch (error) {
    console.error('❌ Error:', error.message);
    return false;
  }
};

module.exports = seedLearningData;
