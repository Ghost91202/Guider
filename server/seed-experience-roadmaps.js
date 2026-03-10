const mongoose = require('mongoose');
const CareerRoadmap = require('./models/CareerRoadmap');
const RoadmapNode = require('./models/RoadmapNode');
require('dotenv').config();

const experienceLevelRoadmaps = [
  {
    roadmapId: 'react-developer-exp',
    jobRole: 'Senior React Developer',
    description: 'Complete roadmap for React developers at all experience levels',
    jobType: 'private',
    skillsRequired: ['React', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Web APIs'],
    technologiesRequired: ['React', 'Redux', 'Next.js', 'Node.js', 'MongoDB'],

    experienceLevels: {
      beginner: {
        title: 'Beginner Journey (0-1 Year)',
        description: 'Master React fundamentals and build your first applications',
        duration: 12,
        focusAreas: ['React Basics', 'JavaScript Essentials', 'Component Architecture', 'State Management Basics'],
        prevalentSkills: ['JSX', 'Components', 'Props', 'Hooks (useState, useEffect)', 'Event Handling']
      },
      intermediate: {
        title: 'Intermediate Path (1-3 Years)',
        description: 'Handle complex applications and professional workflows',
        duration: 8,
        focusAreas: ['Advanced Hooks', 'State Management', 'API Integration', 'Testing', 'Performance Optimization'],
        prevalentSkills: ['Context API', 'Redux', 'Custom Hooks', 'API Calls', 'Unit Testing', 'Code Splitting']
      },
      advanced: {
        title: 'Advanced Mastery (3-5 Years)',
        description: 'Build scalable systems and lead technical decisions',
        duration: 6,
        focusAreas: ['System Design', 'Architecture Patterns', 'Performance', 'Infrastructure', 'Team Leadership'],
        prevalentSkills: ['Micro-frontends', 'Progressive Web Apps', 'Advanced Performance', 'Design Patterns', 'Mentoring']
      },
      expert: {
        title: 'Expert Leadership (5+ Years)',
        description: 'Shape technology strategy and mentor others',
        duration: 4,
        focusAreas: ['Technical Strategy', 'System Architecture', 'Technology Selection', 'Team Development'],
        prevalentSkills: ['Innovation', 'Strategic Planning', 'Full-stack Expertise', 'Leadership', 'Community Contribution']
      }
    },

    topics: [
      {
        topicId: 'react-fundamentals',
        topicName: 'React Fundamentals',
        description: 'Core React concepts and component architecture',
        skills: ['JSX', 'Components', 'Props', 'State', 'Lifecycle'],
        estimatedDays: 14,
        resources: [
          {
            title: 'React Official Documentation',
            type: 'documentation',
            url: 'https://react.dev',
            provider: 'Facebook/Meta',
            duration: 8,
            difficulty: 'beginner',
            relevanceScore: 10
          },
          {
            title: 'Complete React Guide 2024',
            type: 'course',
            url: 'https://udemy.com',
            provider: 'Udemy',
            duration: 40,
            difficulty: 'beginner',
            relevanceScore: 9
          },
          {
            title: 'React Hooks Patterns',
            type: 'article',
            url: 'https://medium.com',
            provider: 'Medium',
            duration: 2,
            difficulty: 'intermediate',
            relevanceScore: 8
          },
          {
            title: 'Advanced React Patterns',
            type: 'course',
            url: 'https://egghead.io',
            provider: 'Egghead',
            duration: 6,
            difficulty: 'advanced',
            relevanceScore: 7
          }
        ],
        interviewQuestions: [
          {
            question: 'What is JSX and why is it used?',
            answer: 'JSX is JavaScript XML syntax extension that allows you to write HTML-like code in JavaScript. It gets transpiled to React.createElement() calls, making component code more readable and maintainable.',
            difficulty: 'beginner',
            frequency: 'common'
          },
          {
            question: 'Explain the difference between functional and class components',
            answer: 'Functional components are JavaScript functions that return JSX. Class components are ES6 classes extending React.Component. With hooks, functional components now have feature parity to class components.',
            difficulty: 'beginner',
            frequency: 'common'
          },
          {
            question: 'What is the significance of keys in React lists?',
            answer: 'Keys help React identify which items have changed, been added, or removed. Proper keys preserve component state during list re-renders and improve performance by allowing React to match elements.',
            difficulty: 'intermediate',
            frequency: 'common'
          }
        ]
      },
      {
        topicId: 'state-management',
        topicName: 'State Management',
        description: 'Managing application state with Redux, Context API, and other solutions',
        skills: ['Redux', 'Context API', 'Zustand', 'MobX', 'State Design Patterns'],
        estimatedDays: 21,
        resources: [
          {
            title: 'Redux Documentation',
            type: 'documentation',
            url: 'https://redux.js.org',
            provider: 'Redux',
            duration: 10,
            difficulty: 'intermediate',
            relevanceScore: 10
          },
          {
            title: 'React Context API Mastery',
            type: 'course',
            url: 'https://udemy.com',
            provider: 'Udemy',
            duration: 8,
            difficulty: 'intermediate',
            relevanceScore: 8
          },
          {
            title: 'Advanced State Management Patterns',
            type: 'article',
            url: 'https://medium.com',
            provider: 'Medium',
            duration: 3,
            difficulty: 'advanced',
            relevanceScore: 7
          }
        ],
        interviewQuestions: [
          {
            question: 'What are the pros and cons of using Redux?',
            answer: 'Pros: Predictable state management, time-travel debugging, middleware support. Cons: Boilerplate code, steep learning curve, overkill for small apps.',
            difficulty: 'intermediate',
            frequency: 'common'
          },
          {
            question: 'When should you use Context API vs Redux?',
            answer: 'Context API for simple state sharing (theming, auth). Redux for complex state logic, multiple reducers, and middleware needs.',
            difficulty: 'intermediate',
            frequency: 'medium'
          }
        ]
      },
      {
        topicId: 'performance',
        topicName: 'Performance Optimization',
        description: 'Optimizing React applications for speed and efficiency',
        skills: ['Memoization', 'Code Splitting', 'Lazy Loading', 'Profiling', 'Bundle Optimization'],
        estimatedDays: 14,
        resources: [
          {
            title: 'React Performance Guide',
            type: 'documentation',
            url: 'https://react.dev/learn/render-and-commit',
            provider: 'React',
            duration: 4,
            difficulty: 'advanced',
            relevanceScore: 9
          },
          {
            title: 'Web Vitals Deep Dive',
            type: 'course',
            url: 'https://web.dev',
            provider: 'Google',
            duration: 3,
            difficulty: 'advanced',
            relevanceScore: 8
          }
        ],
        interviewQuestions: [
          {
            question: 'How does React.memo work and when should you use it?',
            answer: 'React.memo performs shallow comparison of props. It prevents re-renders if props haven\'t changed. Use when components are expensive to render.',
            difficulty: 'advanced',
            frequency: 'common'
          }
        ]
      },
      {
        topicId: 'testing',
        topicName: 'Testing in React',
        description: 'Unit, integration, and E2E testing strategies',
        skills: ['Jest', 'React Testing Library', 'Cypress', 'Test Patterns'],
        estimatedDays: 16,
        resources: [
          {
            title: 'React Testing Library Documentation',
            type: 'documentation',
            url: 'https://testing-library.com/react',
            provider: 'Testing Library',
            duration: 6,
            difficulty: 'intermediate',
            relevanceScore: 9
          },
          {
            title: 'Jest Masterclass',
            type: 'course',
            url: 'https://egghead.io',
            provider: 'Egghead',
            duration: 4,
            difficulty: 'intermediate',
            relevanceScore: 8
          }
        ],
        interviewQuestions: [
          {
            question: 'What is the difference between unit and integration tests?',
            answer: 'Unit tests verify individual functions/components. Integration tests verify multiple components working together. E2E tests verify entire user workflows.',
            difficulty: 'intermediate',
            frequency: 'common'
          }
        ]
      },
      {
        topicId: 'routing',
        topicName: 'Routing with React Router',
        description: 'Client-side routing and navigation patterns',
        skills: ['React Router', 'Navigation', 'Route Protection', 'Dynamic Routing'],
        estimatedDays: 10,
        resources: [
          {
            title: 'React Router v6 Documentation',
            type: 'documentation',
            url: 'https://reactrouter.com',
            provider: 'React Router',
            duration: 5,
            difficulty: 'beginner',
            relevanceScore: 9
          }
        ]
      }
    ],

    tags: ['React', 'Frontend', 'JavaScript', 'Web Development'],
    isTemplate: true,
    isPublic: true
  }
];

async function seedExperienceLevelRoadmaps() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/guider');

    console.log('Seeding experience-level roadmaps...');

    for (const roadmapData of experienceLevelRoadmaps) {
      const existingRoadmap = await CareerRoadmap.findOne({ roadmapId: roadmapData.roadmapId });

      if (existingRoadmap) {
        console.log(`Updating roadmap: ${roadmapData.jobRole}`);
        await CareerRoadmap.updateOne(
          { roadmapId: roadmapData.roadmapId },
          roadmapData
        );
      } else {
        console.log(`Creating roadmap: ${roadmapData.jobRole}`);
        await CareerRoadmap.create(roadmapData);
      }
    }

    console.log('✅ Experience-level roadmaps seeded successfully!');
  } catch (error) {
    console.error('Error seeding roadmaps:', error);
  } finally {
    await mongoose.connection.close();
  }
}

// Run if executed directly
if (require.main === module) {
  seedExperienceLevelRoadmaps();
}

module.exports = seedExperienceLevelRoadmaps;
