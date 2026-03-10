const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
async function connectDB() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

// Import models
const LearningModule = require('../models/LearningModule');
const Job = require('../models/Job');
const User = require('../models/User');
const Company = require('../models/Company');
const CandidateProfile = require('../models/CandidateProfile');

async function seedData() {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing data...');
    await LearningModule.deleteMany({});
    await Job.deleteMany({});
    await CandidateProfile.deleteMany({});

    // Create sample companies
    console.log('Creating companies...');
    const companyData = [
      { name: 'TechCorp', logo: 'https://via.placeholder.com/100', industry: 'Technology' },
      { name: 'DataSystems', logo: 'https://via.placeholder.com/100', industry: 'Software' },
      { name: 'CloudInnovate', logo: 'https://via.placeholder.com/100', industry: 'Cloud Computing' },
    ];

    const companies = [];
    for (const company of companyData) {
      let existing = await Company.findOne({ name: company.name });
      if (!existing) {
        existing = await Company.create(company);
      }
      companies.push(existing);
    }
    console.log(`Using ${companies.length} companies`);

    // Create sample learning modules
    console.log('Creating learning modules...');
    const modules = await LearningModule.insertMany([
      {
        title: 'React Fundamentals',
        description: 'Master React hooks, components, and state management',
        category: 'frontend',
        difficulty: 'beginner',
        tags: ['React', 'JavaScript', 'Frontend'],
        content: '<h2>React Basics</h2><p>Learn the fundamentals of React development...</p>',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: 120,
        resources: [
          { title: 'React Docs', link: 'https://react.dev' },
          { title: 'React Tutorial', link: 'https://github.com/facebook/react' }
        ],
        quizzes: [],
        prerequisites: [],
        author: null,
        rating: 4.5,
        reviews: [],
        enrolledCount: 0,
        completedCount: 0,
        isPublished: true,
      },
      {
        title: 'Node.js Backend Development',
        description: 'Build scalable backend applications with Node.js and Express',
        category: 'backend',
        difficulty: 'intermediate',
        tags: ['Node.js', 'Express', 'Backend', 'JavaScript'],
        content: '<h2>Node.js Essentials</h2><p>Learn to build robust backend services...</p>',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: 180,
        resources: [
          { title: 'Express Docs', link: 'https://expressjs.com' },
          { title: 'Node.js Guide', link: 'https://nodejs.org' }
        ],
        quizzes: [],
        prerequisites: [],
        author: null,
        rating: 4.8,
        reviews: [],
        enrolledCount: 0,
        completedCount: 0,
        isPublished: true,
      },
      {
        title: 'MongoDB & Database Design',
        description: 'Learn database design patterns and MongoDB best practices',
        category: 'database',
        difficulty: 'intermediate',
        tags: ['MongoDB', 'Database', 'NoSQL'],
        content: '<h2>Database Fundamentals</h2><p>Design efficient database schemas...</p>',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: 150,
        resources: [
          { title: 'MongoDB Docs', link: 'https://docs.mongodb.com' },
          { title: 'Data Modeling', link: 'https://www.mongodb.com/developer' }
        ],
        quizzes: [],
        prerequisites: [],
        author: null,
        rating: 4.6,
        reviews: [],
        enrolledCount: 0,
        completedCount: 0,
        isPublished: true,
      },
      {
        title: 'Advanced JavaScript',
        description: 'Deep dive into closures, async/await, and design patterns',
        category: 'frontend',
        difficulty: 'advanced',
        tags: ['JavaScript', 'Advanced', 'Async'],
        content: '<h2>JavaScript Advanced Topics</h2><p>Master advanced JavaScript concepts...</p>',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        duration: 200,
        resources: [
          { title: 'JavaScript.info', link: 'https://javascript.info' },
          { title: 'MDN Docs', link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' }
        ],
        quizzes: [],
        prerequisites: [],
        author: null,
        rating: 4.7,
        reviews: [],
        enrolledCount: 0,
        completedCount: 0,
        isPublished: true,
      },
    ]);

    console.log(`Created ${modules.length} learning modules`);

    // Create a test recruiter user
    console.log('Creating test recruiter user...');
    let recruiter = await User.findOne({ email: 'recruiter@example.com' });
    if (!recruiter) {
      recruiter = await User.create({
        name: 'Jane Recruiter',
        email: 'recruiter@example.com',
        phone: '+1-555-1234',
        password: 'password123',
        role: 'recruiter',
        company: companies[0]._id,
        isActive: true
      });
    }

    // Create sample jobs
    console.log('Creating jobs...');
    const jobs = await Job.insertMany([
      {
        title: 'Senior React Developer',
        description: 'We are looking for an experienced React developer to join our team.',
        company: companies[0]._id,
        postedBy: recruiter._id,
        location: 'San Francisco, CA',
        jobType: 'Full-time',
        salary: '$120k-$160k',
        skills: ['React', 'JavaScript', 'CSS', 'HTML'],
        yearsExperienceRequired: 5,
        status: 'active',
      },
      {
        title: 'Full Stack Developer',
        description: 'Build and maintain web applications with React and Node.js.',
        company: companies[1]._id,
        postedBy: recruiter._id,
        location: 'New York, NY',
        jobType: 'Full-time',
        salary: '$110k-$150k',
        skills: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
        yearsExperienceRequired: 4,
        status: 'active',
      },
      {
        title: 'Backend Engineer',
        description: 'Design and implement scalable backend systems.',
        company: companies[2]._id,
        postedBy: recruiter._id,
        location: 'Seattle, WA',
        jobType: 'Full-time',
        salary: '$130k-$180k',
        skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
        yearsExperienceRequired: 6,
        status: 'active',
      },
      {
        title: 'Frontend Engineer (React)',
        description: 'Create beautiful and responsive user interfaces.',
        company: companies[0]._id,
        postedBy: recruiter._id,
        location: 'Austin, TX',
        jobType: 'Full-time',
        salary: '$100k-$140k',
        skills: ['React', 'TypeScript', 'CSS', 'JavaScript'],
        yearsExperienceRequired: 3,
        status: 'active',
      },
      {
        title: 'Database Administrator',
        description: 'Manage and optimize MongoDB databases.',
        company: companies[1]._id,
        postedBy: recruiter._id,
        location: 'Chicago, IL',
        jobType: 'Full-time',
        salary: '$95k-$130k',
        skills: ['MongoDB', 'Database Design', 'SQL'],
        yearsExperienceRequired: 4,
        status: 'active',
      },
    ]);

    console.log(`Created ${jobs.length} jobs`);

    // Create a sample candidate/jobseeker user
    console.log('Creating test candidate user...');
    let candidate = await User.findOne({ email: 'john@example.com' });
    if (!candidate) {
      candidate = await User.create({
        name: 'John Developer',
        email: 'john@example.com',
        phone: '+1-555-5678',
        password: 'password123',
        role: 'jobseeker',
        title: 'Software Developer',
        location: 'San Francisco, CA',
        isActive: true
      });
    }

    // Create a sample candidate profile
    console.log('Creating candidate profile...');
    // Use a test user ID (you'll need to match this with an actual user)

    const profile = await CandidateProfile.create({
      userId: candidate._id,
      fullName: 'John Developer',
      email: 'john@example.com',
      phone: '+1-555-0123',
      currentRole: 'Software Developer',
      yearsOfExperience: 5,
      expectedSalary: 130000,
      skills: [
        { skillName: 'React', proficiencyLevel: 'advanced', yearsOfExperience: 5 },
        { skillName: 'Node.js', proficiencyLevel: 'intermediate', yearsOfExperience: 3 },
        { skillName: 'MongoDB', proficiencyLevel: 'intermediate', yearsOfExperience: 3 },
        { skillName: 'JavaScript', proficiencyLevel: 'advanced', yearsOfExperience: 6 },
      ],
      workExperience: [
        {
          role: 'Frontend Developer',
          company: 'TechCorp',
          startDate: '2019-01-01',
          endDate: '2022-12-31',
          currentlyWorking: false,
          description: 'Developed React components for web applications'
        },
        {
          role: 'Full Stack Developer',
          company: 'DataSystems',
          startDate: '2023-01-01',
          endDate: null,
          currentlyWorking: true,
          description: 'Building full stack applications with MERN stack'
        }
      ],
      education: [
        {
          degree: 'Bachelor of Science',
          institution: 'University of Technology',
          graduationYear: 2019
        }
      ],
      projects: [
        {
          projectName: 'Job Recommendation Platform',
          description: 'Built an AI-powered job matching system',
          technologies: ['React', 'Node.js', 'MongoDB'],
          repository: 'https://github.com/example/project',
          liveLink: 'https://example.com'
        }
      ],
      autoApplySettings: {
        enabled: false,
        minScore: 70,
        keywords: []
      },
      stats: {
        profileViews: 0,
        applicationsSent: 0,
        offersReceived: 0
      }
    });

    console.log('✅ Seed data created successfully!');
    console.log(`- Learning Modules: ${modules.length}`);
    console.log(`- Jobs: ${jobs.length}`);
    console.log(`- Candidate Profile: 1`);
    console.log(`\nTest Credentials:`);
    console.log(`- Candidate Email: ${candidate.email}, Password: password123`);
    console.log(`- Recruiter Email: ${recruiter.email}, Password: password123`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData();
