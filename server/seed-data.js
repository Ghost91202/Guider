const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Job = require('./models/Job');
const Company = require('./models/Company');
const Application = require('./models/Application');
const Shortlist = require('./models/Shortlist');
const HiringPipeline = require('./models/HiringPipeline');
require('dotenv').config();

const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/guider';

const skillsPool = [
  'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust',
  'TypeScript', 'Vue.js', 'Angular', 'Express.js', 'Django', 'Spring Boot',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Kubernetes',
  'AWS', 'Google Cloud', 'Azure', 'Git', 'CI/CD', 'Jest', 'React Testing Library',
  'GraphQL', 'REST API', 'HTML', 'CSS', 'SASS', 'Tailwind CSS', 'Material-UI'
];

const languages = ['JavaScript', 'Python', 'Java', 'TypeScript', 'Go', 'Rust', 'C++', 'C#'];
const frameworks = ['React', 'Vue.js', 'Angular', 'Express.js', 'Django', 'Spring Boot', 'Next.js'];
const tools = ['Docker', 'Kubernetes', 'Git', 'Jest', 'Webpack', 'Babel', 'ESLint'];

const locations = [
  'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA', 'Los Angeles, CA',
  'Chicago, IL', 'Boston, MA', 'Denver, CO', 'Portland, OR', 'Miami, FL'
];

const industries = [
  'Technology', 'Finance', 'Healthcare', 'Retail', 'Manufacturing',
  'Education', 'Media', 'Telecommunications', 'Energy', 'Real Estate'
];

const certifications = [
  { name: 'AWS Certified Solutions Architect', issuer: 'Amazon' },
  { name: 'Google Cloud Professional', issuer: 'Google' },
  { name: 'Certified Kubernetes Administrator', issuer: 'CNCF' },
  { name: 'Oracle Java Programmer', issuer: 'Oracle' },
  { name: 'AWS Certified Developer', issuer: 'Amazon' }
];

const degreeTypes = ['Bachelor\'s', 'Master\'s', 'Ph.D.', 'Associate'];
const fields = ['Computer Science', 'Engineering', 'Information Technology', 'Business', 'Mathematics'];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Job.deleteMany({});
    await Company.deleteMany({});
    await Application.deleteMany({});
    await Shortlist.deleteMany({});
    await HiringPipeline.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Create test companies
    const companies = await Company.insertMany([
      {
        name: 'TechCorp Solutions',
        website: 'https://techcorp.example.com',
        description: 'Leading software development company',
        location: 'San Francisco, CA',
        size: 'Large'
      },
      {
        name: 'InnovateLabs',
        website: 'https://innovatelabs.example.com',
        description: 'AI and Machine Learning startup',
        location: 'Austin, TX',
        size: 'Medium'
      },
      {
        name: 'CloudFirst Inc',
        website: 'https://cloudfirst.example.com',
        description: 'Cloud infrastructure solutions',
        location: 'Seattle, WA',
        size: 'Large'
      },
      {
        name: 'DataStream Analytics',
        website: 'https://datastream.example.com',
        description: 'Big data and analytics platform',
        location: 'New York, NY',
        size: 'Medium'
      }
    ]);
    console.log(`✅ Created ${companies.length} companies`);

    // Create recruiter accounts
    const recruiters = await User.insertMany([
      {
        name: 'Sarah Johnson',
        email: 'sarah.recruiter@techcorp.example.com',
        phone: '1111111111',
        password: await bcrypt.hash('Password123', 10),
        role: 'recruiter',
        title: 'Senior Recruiter',
        companyName: 'TechCorp Solutions',
        companyWebsite: 'https://techcorp.example.com',
        location: 'San Francisco, CA'
      },
      {
        name: 'Mike Chen',
        email: 'mike.recruiter@innovatelabs.example.com',
        phone: '2222222222',
        password: await bcrypt.hash('Password123', 10),
        role: 'recruiter',
        title: 'HR Manager',
        companyName: 'InnovateLabs',
        companyWebsite: 'https://innovatelabs.example.com',
        location: 'Austin, TX'
      },
      {
        name: 'Emma Davis',
        email: 'emma.recruiter@cloudfirst.example.com',
        phone: '3333333333',
        password: await bcrypt.hash('Password123', 10),
        role: 'recruiter',
        title: 'Talent Acquisition',
        companyName: 'CloudFirst Inc',
        companyWebsite: 'https://cloudfirst.example.com',
        location: 'Seattle, WA'
      }
    ]);
    console.log(`✅ Created ${recruiters.length} recruiters`);

    // Create job seeker candidates with detailed profiles
    const candidates = [];
    for (let i = 0; i < 15; i++) {
      const randomSkills = [];
      for (let j = 0; j < 5; j++) {
        randomSkills.push(skillsPool[Math.floor(Math.random() * skillsPool.length)]);
      }

      const randomLanguages = languages.slice(0, Math.floor(Math.random() * 3) + 1);
      const randomFrameworks = frameworks.slice(0, Math.floor(Math.random() * 3) + 1);
      const randomCerts = certifications.slice(0, Math.floor(Math.random() * 2));

      candidates.push({
        name: `Candidate ${i + 1}`,
        email: `candidate${i + 1}@example.com`,
        phone: `555${String(i).padStart(7, '0')}`,
        password: await bcrypt.hash('Password123', 10),
        role: 'jobseeker',
        title: ['Senior React Developer', 'Full Stack Engineer', 'Backend Developer', 'DevOps Engineer', 'Data Scientist'][i % 5],
        bio: 'Passionate developer with strong technical skills',
        skills: randomSkills,
        profilePicture: `https://i.pravatar.cc/150?img=${i}`,
        location: locations[i % locations.length],
        currentLocation: locations[i % locations.length],
        currentCompany: ['Google', 'Microsoft', 'Facebook', 'Amazon', 'Apple'][i % 5],
        currentJobTitle: ['Senior Developer', 'Tech Lead', 'Software Engineer', 'Principal Engineer'][i % 4],
        industry: industries[i % industries.length],
        totalExperienceYears: (i % 10) + 2,
        relevantExperienceYears: (i % 8) + 1,

        // Skills with experience
        skillsWithExperience: randomSkills.map(skill => ({
          skill,
          yearsOfExperience: Math.floor(Math.random() * 8) + 1,
          proficiencyLevel: ['Beginner', 'Intermediate', 'Advanced', 'Expert'][Math.floor(Math.random() * 4)]
        })),
        programmingLanguages: randomLanguages,
        frameworks: randomFrameworks,
        tools: tools.slice(0, Math.floor(Math.random() * 3) + 1),

        // Education
        education: [
          {
            school: ['Stanford', 'MIT', 'Berkeley', 'CMU', 'Harvard'][i % 5],
            degree: degreeTypes[Math.floor(Math.random() * 3)],
            field: fields[Math.floor(Math.random() * fields.length)],
            graduationDate: new Date(2015 + Math.floor(Math.random() * 8), Math.floor(Math.random() * 12), 1)
          }
        ],

        // Certifications
        certifications: randomCerts,

        // Salary expectations
        expectedSalary: 80000 + Math.random() * 100000,
        salaryNegotiable: Math.random() > 0.5,

        // Availability
        noticePeriod: ['Immediate', '15 days', '30 days', '60 days', '90 days'][Math.floor(Math.random() * 5)],
        activelyLooking: Math.random() > 0.3,

        // Work preferences
        workMode: ['Remote', 'Onsite', 'Hybrid', 'Flexible'][Math.floor(Math.random() * 4)],
        willingToRelocate: Math.random() > 0.5,

        // Links
        linkedinProfile: `https://linkedin.com/in/candidate${i + 1}`,
        githubProfile: `https://github.com/candidate${i + 1}`,
        portfolioWebsite: `https://portfolio${i + 1}.example.com`,

        // Resume content for Boolean search
        resumeContent: `${randomSkills.join(', ')} ${randomLanguages.join(', ')} ${randomFrameworks.join(', ')}`,

        // Profile tracking
        profileCompleteness: 75 + Math.floor(Math.random() * 25),
        lastActivityDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      });
    }

    const savedCandidates = await User.insertMany(candidates);
    console.log(`✅ Created ${savedCandidates.length} job seeker candidates`);

    // Create job postings
    const jobs = [];
    const jobTitles = [
      'Senior React Developer', 'Full Stack Engineer', 'DevOps Engineer',
      'Backend Developer', 'Data Scientist', 'Frontend Engineer', 'QA Engineer'
    ];
    const jobDescriptions = [
      'We are looking for an experienced developer with strong technical skills...',
      'Join our team to work on innovative projects using latest technologies...',
      'Help us build scalable solutions for millions of users worldwide...',
      'Opportunity to work with cutting-edge technologies and talented team...'
    ];

    for (let i = 0; i < 20; i++) {
      jobs.push({
        title: jobTitles[i % jobTitles.length],
        description: jobDescriptions[i % jobDescriptions.length],
        company: companies[i % companies.length]._id,
        location: locations[i % locations.length],
        salary: `$${80000 + Math.random() * 100000}`,
        jobType: ['Full-time', 'Part-time', 'Contract'][Math.floor(Math.random() * 3)],
        skills: skillsPool.slice(0, Math.floor(Math.random() * 5) + 3),
        postedBy: recruiters[i % recruiters.length]._id,
        applicants: [],
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      });
    }

    const savedJobs = await Job.insertMany(jobs);
    console.log(`✅ Created ${savedJobs.length} job postings`);

    // Create applications
    const applications = [];
    for (let i = 0; i < 30; i++) {
      const candidate = savedCandidates[Math.floor(Math.random() * savedCandidates.length)];
      const job = savedJobs[Math.floor(Math.random() * savedJobs.length)];
      const recruiter = recruiters[Math.floor(Math.random() * recruiters.length)];

      const statuses = ['applied', 'reviewed', 'shortlisted', 'interview', 'offer', 'rejected'];
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      applications.push({
        jobSeekerId: candidate._id,
        jobId: job._id,
        recruiterId: recruiter._id,
        status,
        appliedAt: new Date(Date.now() - Math.random() * 20 * 24 * 60 * 60 * 1000),
        coverLetter: 'I am very interested in this position and believe my skills are a great fit...',
        inviteSent: Math.random() > 0.4,
        inviteSentAt: new Date(Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000),
        inviteMessage: 'We are impressed with your profile. Would you be interested in an interview?',
        interviewScheduled: status === 'interview' || status === 'offer',
        interviewDate: status === 'interview' || status === 'offer' ? new Date(Date.now() + Math.random() * 10 * 24 * 60 * 60 * 1000) : null,
        interviewType: ['phone', 'video', 'in-person'][Math.floor(Math.random() * 3)],
        recruiterRating: status === 'offer' ? Math.floor(Math.random() * 5) + 1 : null,
        candidateRating: null,
        activities: [
          {
            action: 'applied',
            timestamp: new Date(Date.now() - Math.random() * 20 * 24 * 60 * 60 * 1000),
            details: 'Application submitted'
          }
        ]
      });
    }

    const savedApplications = await Application.insertMany(applications);
    console.log(`✅ Created ${savedApplications.length} applications`);

    // Create Shortlisted candidates for testing
    const shortlists = [];
    const tags = ['Frontend', 'Backend', 'Full-Stack', 'Strong Fundamentals', 'Senior Level', 'Junior', 'Mid-Level'];

    for (let i = 0; i < Math.min(8, savedCandidates.length); i++) {
      shortlists.push({
        recruiterId: recruiters[0]._id,
        candidateId: savedCandidates[i]._id,
        jobId: savedJobs[0]._id,
        tags: [tags[Math.floor(Math.random() * tags.length)], tags[Math.floor(Math.random() * tags.length)]],
        status: 'shortlisted',
        notes: [
          {
            note: 'Strong technical skills',
            createdBy: recruiters[0]._id,
            createdAt: new Date()
          },
          {
            note: 'Available in 2 weeks',
            createdBy: recruiters[0]._id,
            createdAt: new Date()
          }
        ],
        pipelineStage: ['shortlisted', 'screening', 'technical_interview'][i % 3],
        pipelinePosition: i,
        createdAt: new Date()
      });
    }

    const savedShortlists = await Shortlist.insertMany(shortlists);
    console.log(`✅ Created ${savedShortlists.length} shortlisted candidates`);

    // Create Hiring Pipeline entries for testing
    const pipelineStages = ['shortlisted', 'screening', 'technical_interview', 'hr_interview', 'offer', 'hired'];
    const pipelines = [];

    for (let i = 0; i < Math.min(10, savedCandidates.length); i++) {
      const stages = [];
      const stageIndex = i % pipelineStages.length;

      for (let j = 0; j <= stageIndex; j++) {
        stages.push({
          stage: pipelineStages[j],
          enteredAt: new Date(Date.now() - (stageIndex - j) * 5 * 24 * 60 * 60 * 1000),
          exitedAt: j < stageIndex ? new Date(Date.now() - (stageIndex - j - 1) * 5 * 24 * 60 * 60 * 1000) : null,
          notes: `Interview for ${pipelineStages[j]} stage`,
          rating: j === stageIndex ? Math.floor(Math.random() * 5) + 1 : null
        });
      }

      pipelines.push({
        recruiterId: recruiters[0]._id,
        candidateId: savedCandidates[i]._id,
        jobId: savedJobs[0]._id,
        stages: stages,
        currentStage: pipelineStages[stageIndex],
        position: i,
        lastActivityAt: new Date(),
        createdAt: new Date()
      });
    }

    const savedPipelines = await HiringPipeline.insertMany(pipelines);
    console.log(`✅ Created ${savedPipelines.length} hiring pipeline entries`);

    console.log('\n✨ Database seeding completed successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('Recruiter - Email: sarah.recruiter@techcorp.example.com, Password: Password123');
    console.log('Candidate - Email: candidate1@example.com, Password: Password123');
    console.log(`\n📊 Summary:`);
    console.log(`- Companies: ${companies.length}`);
    console.log(`- Recruiters: ${recruiters.length}`);
    console.log(`- Candidates: ${savedCandidates.length}`);
    console.log(`- Jobs: ${savedJobs.length}`);
    console.log(`- Applications: ${savedApplications.length}`);
    console.log(`- Shortlisted: ${savedShortlists.length}`);
    console.log(`- Pipeline Entries: ${savedPipelines.length}`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
