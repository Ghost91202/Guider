const mongoose = require('mongoose');
const CareerRoadmap = require('./models/CareerRoadmap');

const seedCareerRoadmaps = async () => {
  try {
    console.log('🌱 Seeding comprehensive career roadmaps...');

    // Clear existing roadmaps
    await CareerRoadmap.deleteMany({});
    console.log('✅ Cleared existing roadmaps');

    const roadmaps = [
      // Frontend Developer
      {
        roadmapId: 'frontend-developer-001',
        jobRole: 'Frontend Developer',
        description: 'Complete roadmap to become a professional Frontend Developer',
        targetCompanies: ['Google', 'Meta', 'Netflix', 'Airbnb', 'Spotify'],
        jobType: 'private',
        skillsRequired: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Git'],
        technologiesRequired: ['React', 'Vue.js', 'Angular', 'Webpack', 'Babel'],
        certificationsRequired: ['Google Developer Certification', 'Meta Frontend Developer Certificate'],
        isTemplate: true,
        timelineOptions: { totalDuration: 6 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'HTML & CSS Fundamentals',
            description: 'Master the building blocks of web development',
            duration: 2,
            skills: ['HTML5', 'CSS3', 'Flexbox', 'Grid', 'Responsive Design'],
            learningResources: [
              {
                type: 'documentation',
                title: 'MDN Web Docs - HTML',
                url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
                provider: 'MDN',
                estimatedHours: 8,
                difficulty: 'beginner'
              },
              {
                type: 'course',
                title: 'CSS Masterclass',
                url: 'https://example.com/css-course',
                provider: 'Udemy',
                estimatedHours: 12,
                difficulty: 'beginner'
              }
            ],
            projects: [
              {
                title: 'Personal Portfolio Website',
                description: 'Create a responsive portfolio website using HTML and CSS',
                difficulty: 'beginner',
                technologies: ['HTML', 'CSS'],
                estimatedHours: 16
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'JavaScript Fundamentals',
            description: 'Learn core JavaScript concepts and DOM manipulation',
            duration: 3,
            skills: ['ES6+', 'DOM Manipulation', 'Async/Await', 'Promises', 'Modules'],
            learningResources: [
              {
                type: 'course',
                title: 'JavaScript: The Complete Guide',
                url: 'https://example.com/js-course',
                provider: 'Udemy',
                estimatedHours: 20,
                difficulty: 'beginner'
              }
            ],
            projects: [
              {
                title: 'Interactive Todo App',
                description: 'Build a todo application with local storage',
                difficulty: 'intermediate',
                technologies: ['JavaScript', 'HTML', 'CSS'],
                estimatedHours: 20
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'React Development',
            description: 'Master React and modern frontend frameworks',
            duration: 4,
            skills: ['React', 'Hooks', 'Context API', 'Redux', 'React Router'],
            learningResources: [
              {
                type: 'documentation',
                title: 'React Official Documentation',
                url: 'https://react.dev',
                provider: 'React',
                estimatedHours: 15,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'E-commerce Dashboard',
                description: 'Create a full-featured e-commerce admin dashboard',
                difficulty: 'advanced',
                technologies: ['React', 'Redux', 'Material-UI'],
                estimatedHours: 40
              }
            ]
          },
          {
            stageNumber: 4,
            stageName: 'Advanced Topics & Tools',
            description: 'Learn advanced concepts and development tools',
            duration: 3,
            skills: ['TypeScript', 'Testing', 'Performance', 'Accessibility', 'Webpack'],
            learningResources: [
              {
                type: 'course',
                title: 'Advanced React Patterns',
                url: 'https://example.com/advanced-react',
                provider: 'Frontend Masters',
                estimatedHours: 18,
                difficulty: 'advanced'
              }
            ],
            projects: [
              {
                title: 'Real-time Chat Application',
                description: 'Build a real-time chat app with WebSocket',
                difficulty: 'advanced',
                technologies: ['React', 'Socket.io', 'Node.js'],
                estimatedHours: 35
              }
            ]
          },
          {
            stageNumber: 5,
            stageName: 'Interview Preparation',
            description: 'Prepare for frontend developer interviews',
            duration: 2,
            skills: ['System Design', 'Code Review', 'Interview Questions'],
            learningResources: [
              {
                type: 'course',
                title: 'Frontend Interview Preparation',
                url: 'https://example.com/frontend-interview',
                provider: 'AlgoExpert',
                estimatedHours: 25,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['JavaScript Fundamentals', 'React', 'CSS', 'Browser APIs', 'Performance'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 14,
        recommendedPace: '2-3 hours daily',
        tags: ['frontend', 'javascript', 'react', 'web-development']
      },

      // Backend Developer
      {
        roadmapId: 'backend-developer-001',
        jobRole: 'Backend Developer',
        description: 'Complete roadmap to become a professional Backend Developer',
        targetCompanies: ['Amazon', 'Microsoft', 'Netflix', 'Stripe', 'Uber'],
        jobType: 'private',
        skillsRequired: ['Node.js', 'Python', 'Databases', 'APIs', 'Security'],
        technologiesRequired: ['Express.js', 'Django', 'PostgreSQL', 'MongoDB', 'Redis'],
        certificationsRequired: ['AWS Certified Developer', 'Google Cloud Professional'],
        isTemplate: true,
        timelineOptions: { totalDuration: 6 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Programming Fundamentals',
            description: 'Master core programming concepts and languages',
            duration: 3,
            skills: ['Data Structures', 'Algorithms', 'OOP', 'Python/Node.js'],
            learningResources: [
              {
                type: 'course',
                title: 'CS50: Introduction to Computer Science',
                url: 'https://cs50.harvard.edu/college/2023/spring/',
                provider: 'Harvard',
                estimatedHours: 120,
                difficulty: 'beginner'
              }
            ],
            projects: [
              {
                title: 'Command Line Task Manager',
                description: 'Build a CLI task management application',
                difficulty: 'beginner',
                technologies: ['Python'],
                estimatedHours: 20
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Database Design & Management',
            description: 'Learn database design, SQL, and NoSQL databases',
            duration: 3,
            skills: ['SQL', 'PostgreSQL', 'MongoDB', 'Database Design', 'Indexing'],
            learningResources: [
              {
                type: 'course',
                title: 'Database Design and Management',
                url: 'https://example.com/database-course',
                provider: 'Stanford',
                estimatedHours: 30,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'Blog CMS with Database',
                description: 'Create a content management system with user authentication',
                difficulty: 'intermediate',
                technologies: ['Node.js', 'PostgreSQL', 'Express'],
                estimatedHours: 40
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'API Development & Microservices',
            description: 'Master API design and microservices architecture',
            duration: 4,
            skills: ['REST APIs', 'GraphQL', 'Microservices', 'Docker', 'Kubernetes'],
            learningResources: [
              {
                type: 'course',
                title: 'API Design and Development',
                url: 'https://example.com/api-course',
                provider: 'API Academy',
                estimatedHours: 25,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'Microservices E-commerce API',
                description: 'Build a scalable e-commerce API with microservices',
                difficulty: 'advanced',
                technologies: ['Node.js', 'Docker', 'Kubernetes', 'RabbitMQ'],
                estimatedHours: 60
              }
            ]
          },
          {
            stageNumber: 4,
            stageName: 'Security & Performance',
            description: 'Learn security best practices and performance optimization',
            duration: 3,
            skills: ['Authentication', 'Authorization', 'Encryption', 'Caching', 'Load Balancing'],
            learningResources: [
              {
                type: 'course',
                title: 'Web Security Fundamentals',
                url: 'https://example.com/security-course',
                provider: 'OWASP',
                estimatedHours: 20,
                difficulty: 'advanced'
              }
            ],
            projects: [
              {
                title: 'Secure API Gateway',
                description: 'Build an API gateway with authentication and rate limiting',
                difficulty: 'advanced',
                technologies: ['Node.js', 'Redis', 'JWT', 'OAuth'],
                estimatedHours: 45
              }
            ]
          },
          {
            stageNumber: 5,
            stageName: 'Interview Preparation',
            description: 'Prepare for backend developer interviews',
            duration: 2,
            skills: ['System Design', 'Code Review', 'Interview Questions'],
            learningResources: [
              {
                type: 'course',
                title: 'Backend Interview Preparation',
                url: 'https://example.com/backend-interview',
                provider: 'AlgoExpert',
                estimatedHours: 30,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['System Design', 'Databases', 'APIs', 'Security', 'Performance'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Leadership']
        },
        estimatedDuration: 15,
        recommendedPace: '3-4 hours daily',
        tags: ['backend', 'nodejs', 'python', 'databases', 'apis']
      },

      // Full Stack Developer
      {
        roadmapId: 'fullstack-developer-001',
        jobRole: 'Full Stack Developer',
        description: 'Complete roadmap to become a professional Full Stack Developer',
        targetCompanies: ['Facebook', 'Amazon', 'Microsoft', 'Netflix', 'Spotify'],
        jobType: 'private',
        skillsRequired: ['Frontend', 'Backend', 'Databases', 'DevOps', 'Testing'],
        technologiesRequired: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
        certificationsRequired: ['AWS Solutions Architect', 'Google Cloud Architect'],
        isTemplate: true,
        timelineOptions: { totalDuration: 9 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Frontend Fundamentals',
            description: 'Master frontend development basics',
            duration: 3,
            skills: ['HTML', 'CSS', 'JavaScript', 'React'],
            learningResources: [
              {
                type: 'course',
                title: 'Full Stack Web Development',
                url: 'https://example.com/fullstack-course',
                provider: 'Coursera',
                estimatedHours: 40,
                difficulty: 'beginner'
              }
            ],
            projects: [
              {
                title: 'Full Stack Blog Application',
                description: 'Build a complete blog with frontend and backend',
                difficulty: 'intermediate',
                technologies: ['React', 'Node.js', 'MongoDB'],
                estimatedHours: 50
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Backend Development',
            description: 'Learn backend development and APIs',
            duration: 3,
            skills: ['Node.js', 'Express', 'APIs', 'Authentication'],
            learningResources: [
              {
                type: 'course',
                title: 'Backend Development with Node.js',
                url: 'https://example.com/backend-course',
                provider: 'Udemy',
                estimatedHours: 25,
                difficulty: 'intermediate'
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Database & DevOps',
            description: 'Master databases and deployment',
            duration: 3,
            skills: ['PostgreSQL', 'MongoDB', 'Docker', 'AWS'],
            learningResources: [
              {
                type: 'course',
                title: 'DevOps for Developers',
                url: 'https://example.com/devops-course',
                provider: 'Linux Academy',
                estimatedHours: 30,
                difficulty: 'intermediate'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Full Stack Development', 'System Design', 'Databases', 'DevOps'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 27,
        recommendedPace: '4-5 hours daily',
        tags: ['fullstack', 'frontend', 'backend', 'devops']
      },

      // DevOps Engineer
      {
        roadmapId: 'devops-engineer-001',
        jobRole: 'DevOps Engineer',
        description: 'Complete roadmap to become a professional DevOps Engineer',
        targetCompanies: ['Amazon', 'Google', 'Microsoft', 'Netflix', 'Spotify'],
        jobType: 'private',
        skillsRequired: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'Cloud'],
        technologiesRequired: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
        certificationsRequired: ['AWS DevOps Engineer', 'CKA (Kubernetes)'],
        isTemplate: true,
        timelineOptions: { totalDuration: 8 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Linux & System Administration',
            description: 'Master Linux and system administration',
            duration: 4,
            skills: ['Linux', 'Shell Scripting', 'System Administration', 'Networking'],
            learningResources: [
              {
                type: 'course',
                title: 'Linux System Administration',
                url: 'https://example.com/linux-course',
                provider: 'Linux Academy',
                estimatedHours: 35,
                difficulty: 'beginner'
              }
            ],
            projects: [
              {
                title: 'Automated Server Setup',
                description: 'Create automated scripts for server provisioning',
                difficulty: 'intermediate',
                technologies: ['Bash', 'Ansible'],
                estimatedHours: 30
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Containerization & Orchestration',
            description: 'Learn Docker and Kubernetes',
            duration: 4,
            skills: ['Docker', 'Kubernetes', 'Container Orchestration', 'Microservices'],
            learningResources: [
              {
                type: 'course',
                title: 'Docker and Kubernetes',
                url: 'https://example.com/docker-k8s-course',
                provider: 'Udemy',
                estimatedHours: 40,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'Microservices Deployment',
                description: 'Deploy a microservices application on Kubernetes',
                difficulty: 'advanced',
                technologies: ['Docker', 'Kubernetes', 'Helm'],
                estimatedHours: 50
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'CI/CD & Cloud Platforms',
            description: 'Master CI/CD pipelines and cloud platforms',
            duration: 4,
            skills: ['Jenkins', 'GitLab CI', 'AWS', 'Terraform', 'Monitoring'],
            learningResources: [
              {
                type: 'course',
                title: 'AWS DevOps Professional',
                url: 'https://example.com/aws-devops',
                provider: 'AWS',
                estimatedHours: 45,
                difficulty: 'advanced'
              }
            ],
            projects: [
              {
                title: 'Complete CI/CD Pipeline',
                description: 'Build a complete CI/CD pipeline with monitoring',
                difficulty: 'advanced',
                technologies: ['Jenkins', 'Docker', 'AWS', 'Prometheus'],
                estimatedHours: 60
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['System Administration', 'Containerization', 'CI/CD', 'Cloud'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 24,
        recommendedPace: '3-4 hours daily',
        tags: ['devops', 'cloud', 'docker', 'kubernetes', 'aws']
      },

      // Data Scientist
      {
        roadmapId: 'data-scientist-001',
        jobRole: 'Data Scientist',
        description: 'Complete roadmap to become a professional Data Scientist',
        targetCompanies: ['Google', 'Meta', 'Amazon', 'Netflix', 'Airbnb'],
        jobType: 'private',
        skillsRequired: ['Python', 'Statistics', 'Machine Learning', 'SQL', 'Visualization'],
        technologiesRequired: ['Python', 'Pandas', 'Scikit-learn', 'TensorFlow', 'Tableau'],
        certificationsRequired: ['TensorFlow Developer Certificate', 'AWS ML Specialty'],
        isTemplate: true,
        timelineOptions: { totalDuration: 9 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Python & Statistics Fundamentals',
            description: 'Master Python programming and statistics',
            duration: 4,
            skills: ['Python', 'Statistics', 'Probability', 'Linear Algebra'],
            learningResources: [
              {
                type: 'course',
                title: 'Python for Data Science',
                url: 'https://example.com/python-ds',
                provider: 'Coursera',
                estimatedHours: 30,
                difficulty: 'beginner'
              }
            ],
            projects: [
              {
                title: 'Statistical Analysis Project',
                description: 'Analyze a dataset and create statistical models',
                difficulty: 'intermediate',
                technologies: ['Python', 'Pandas', 'Matplotlib'],
                estimatedHours: 40
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Machine Learning',
            description: 'Learn machine learning algorithms and techniques',
            duration: 5,
            skills: ['Supervised Learning', 'Unsupervised Learning', 'Deep Learning', 'NLP'],
            learningResources: [
              {
                type: 'course',
                title: 'Machine Learning by Andrew Ng',
                url: 'https://www.coursera.org/learn/machine-learning',
                provider: 'Coursera',
                estimatedHours: 55,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'ML Model Deployment',
                description: 'Build and deploy a machine learning model',
                difficulty: 'advanced',
                technologies: ['Python', 'Scikit-learn', 'Flask', 'Docker'],
                estimatedHours: 50
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Big Data & Advanced Analytics',
            description: 'Master big data tools and advanced analytics',
            duration: 4,
            skills: ['Big Data', 'Spark', 'Hadoop', 'Time Series', 'A/B Testing'],
            learningResources: [
              {
                type: 'course',
                title: 'Big Data Analytics',
                url: 'https://example.com/bigdata-course',
                provider: 'edX',
                estimatedHours: 35,
                difficulty: 'advanced'
              }
            ],
            projects: [
              {
                title: 'Big Data Analytics Dashboard',
                description: 'Create a dashboard for big data analytics',
                difficulty: 'advanced',
                technologies: ['Python', 'Spark', 'Tableau', 'AWS'],
                estimatedHours: 60
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Statistics', 'Machine Learning', 'Python', 'SQL', 'A/B Testing'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 26,
        recommendedPace: '4-5 hours daily',
        tags: ['data-science', 'machine-learning', 'python', 'statistics']
      },

      // AI/ML Engineer
      {
        roadmapId: 'ai-ml-engineer-001',
        jobRole: 'AI / ML Engineer',
        description: 'Complete roadmap to become a professional AI/ML Engineer',
        targetCompanies: ['OpenAI', 'Google', 'Meta', 'Tesla', 'NVIDIA'],
        jobType: 'private',
        skillsRequired: ['Python', 'Machine Learning', 'Deep Learning', 'MLOps', 'Cloud'],
        technologiesRequired: ['TensorFlow', 'PyTorch', 'Kubernetes', 'AWS', 'Docker'],
        certificationsRequired: ['TensorFlow Developer', 'AWS ML Specialty', 'CKA'],
        isTemplate: true,
        timelineOptions: { totalDuration: 12 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Python & Math Fundamentals',
            description: 'Master Python and mathematical foundations',
            duration: 4,
            skills: ['Python', 'Linear Algebra', 'Calculus', 'Statistics', 'Probability'],
            learningResources: [
              {
                type: 'course',
                title: 'Mathematics for Machine Learning',
                url: 'https://www.coursera.org/specializations/mathematics-machine-learning',
                provider: 'Coursera',
                estimatedHours: 40,
                difficulty: 'intermediate'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Machine Learning Fundamentals',
            description: 'Learn core machine learning algorithms',
            duration: 5,
            skills: ['Supervised Learning', 'Unsupervised Learning', 'Feature Engineering', 'Model Evaluation'],
            learningResources: [
              {
                type: 'course',
                title: 'Machine Learning Specialization',
                url: 'https://www.coursera.org/specializations/machine-learning-introduction',
                provider: 'Coursera',
                estimatedHours: 60,
                difficulty: 'intermediate'
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Deep Learning',
            description: 'Master deep learning and neural networks',
            duration: 6,
            skills: ['Neural Networks', 'CNN', 'RNN', 'Transformers', 'Computer Vision', 'NLP'],
            learningResources: [
              {
                type: 'course',
                title: 'Deep Learning Specialization',
                url: 'https://www.coursera.org/specializations/deep-learning',
                provider: 'Coursera',
                estimatedHours: 80,
                difficulty: 'advanced'
              }
            ]
          },
          {
            stageNumber: 4,
            stageName: 'MLOps & Production',
            description: 'Learn to deploy and maintain ML systems',
            duration: 4,
            skills: ['MLOps', 'Model Deployment', 'Monitoring', 'A/B Testing', 'Kubernetes'],
            learningResources: [
              {
                type: 'course',
                title: 'MLOps Zoomcamp',
                url: 'https://github.com/DataTalksClub/mlops-zoomcamp',
                provider: 'DataTalksClub',
                estimatedHours: 50,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Machine Learning', 'Deep Learning', 'System Design', 'MLOps'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Research']
        },
        estimatedDuration: 38,
        recommendedPace: '5-6 hours daily',
        tags: ['ai', 'machine-learning', 'deep-learning', 'mlops']
      },

      // Mobile Developer
      {
        roadmapId: 'mobile-developer-001',
        jobRole: 'Mobile Developer',
        description: 'Complete roadmap to become a professional Mobile Developer',
        targetCompanies: ['Google', 'Meta', 'Apple', 'Airbnb', 'Uber'],
        jobType: 'private',
        skillsRequired: ['React Native', 'Flutter', 'iOS', 'Android', 'APIs'],
        technologiesRequired: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
        certificationsRequired: ['Google Associate Android Developer', 'Apple Developer'],
        isTemplate: true,
        timelineOptions: { totalDuration: 7 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Mobile Development Fundamentals',
            description: 'Learn mobile development basics and platforms',
            duration: 3,
            skills: ['Mobile UI/UX', 'Platform Differences', 'App Architecture', 'APIs'],
            learningResources: [
              {
                type: 'course',
                title: 'Mobile Development Fundamentals',
                url: 'https://example.com/mobile-fundamentals',
                provider: 'Udacity',
                estimatedHours: 25,
                difficulty: 'beginner'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'React Native Development',
            description: 'Master cross-platform development with React Native',
            duration: 4,
            skills: ['React Native', 'JavaScript', 'Navigation', 'State Management', 'APIs'],
            learningResources: [
              {
                type: 'course',
                title: 'React Native - The Practical Guide',
                url: 'https://example.com/react-native-course',
                provider: 'Udemy',
                estimatedHours: 35,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'Social Media App',
                description: 'Build a social media application with React Native',
                difficulty: 'advanced',
                technologies: ['React Native', 'Firebase', 'Redux'],
                estimatedHours: 60
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Native Development',
            description: 'Learn native iOS and Android development',
            duration: 4,
            skills: ['Swift', 'Kotlin', 'Native APIs', 'Performance Optimization'],
            learningResources: [
              {
                type: 'course',
                title: 'iOS Development with Swift',
                url: 'https://example.com/ios-course',
                provider: 'Apple',
                estimatedHours: 40,
                difficulty: 'intermediate'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Mobile Development', 'React Native', 'APIs', 'Performance'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 22,
        recommendedPace: '3-4 hours daily',
        tags: ['mobile', 'react-native', 'flutter', 'ios', 'android']
      },

      // Cloud Engineer
      {
        roadmapId: 'cloud-engineer-001',
        jobRole: 'Cloud Engineer',
        description: 'Complete roadmap to become a professional Cloud Engineer',
        targetCompanies: ['Amazon', 'Google', 'Microsoft', 'Netflix', 'Spotify'],
        jobType: 'private',
        skillsRequired: ['AWS', 'Azure', 'GCP', 'Infrastructure', 'Security'],
        technologiesRequired: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'Python'],
        certificationsRequired: ['AWS Solutions Architect', 'Google Cloud Architect', 'CKA'],
        isTemplate: true,
        timelineOptions: { totalDuration: 8 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Cloud Fundamentals',
            description: 'Learn cloud computing basics and concepts',
            duration: 3,
            skills: ['Cloud Concepts', 'IaaS/PaaS/SaaS', 'Networking', 'Security'],
            learningResources: [
              {
                type: 'course',
                title: 'AWS Cloud Practitioner',
                url: 'https://aws.amazon.com/training/learn-about/cloud-practitioner/',
                provider: 'AWS',
                estimatedHours: 20,
                difficulty: 'beginner'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Infrastructure as Code',
            description: 'Master IaC tools and automation',
            duration: 4,
            skills: ['Terraform', 'CloudFormation', 'Ansible', 'Automation'],
            learningResources: [
              {
                type: 'course',
                title: 'Infrastructure as Code',
                url: 'https://example.com/iac-course',
                provider: 'Linux Academy',
                estimatedHours: 30,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'Automated Cloud Infrastructure',
                description: 'Create automated cloud infrastructure with Terraform',
                difficulty: 'advanced',
                technologies: ['Terraform', 'AWS', 'Docker'],
                estimatedHours: 45
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Advanced Cloud Services',
            description: 'Learn advanced cloud services and architectures',
            duration: 4,
            skills: ['Serverless', 'Microservices', 'Containers', 'Monitoring', 'Security'],
            learningResources: [
              {
                type: 'course',
                title: 'AWS Solutions Architect Professional',
                url: 'https://aws.amazon.com/certification/certified-solutions-architect-professional/',
                provider: 'AWS',
                estimatedHours: 40,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Cloud Architecture', 'Infrastructure', 'Security', 'Scalability'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 24,
        recommendedPace: '4-5 hours daily',
        tags: ['cloud', 'aws', 'azure', 'gcp', 'terraform']
      },

      // Cybersecurity Engineer
      {
        roadmapId: 'cybersecurity-engineer-001',
        jobRole: 'Cybersecurity Engineer',
        description: 'Complete roadmap to become a professional Cybersecurity Engineer',
        targetCompanies: ['CrowdStrike', 'Palo Alto', 'Cisco', 'Check Point', 'Fortinet'],
        jobType: 'private',
        skillsRequired: ['Network Security', 'Ethical Hacking', 'Cryptography', 'Compliance'],
        technologiesRequired: ['Firewalls', 'SIEM', 'IDS/IPS', 'VPN', 'Kali Linux'],
        certificationsRequired: ['CISSP', 'CEH', 'CompTIA Security+', 'OSCP'],
        isTemplate: true,
        timelineOptions: { totalDuration: 10 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Security Fundamentals',
            description: 'Learn cybersecurity basics and concepts',
            duration: 4,
            skills: ['Network Security', 'Cryptography', 'Risk Assessment', 'Compliance'],
            learningResources: [
              {
                type: 'course',
                title: 'Cybersecurity Fundamentals',
                url: 'https://www.coursera.org/specializations/ibm-cybersecurity-analyst',
                provider: 'Coursera',
                estimatedHours: 35,
                difficulty: 'beginner'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Network Security & Tools',
            description: 'Master network security and security tools',
            duration: 5,
            skills: ['Firewalls', 'VPN', 'Intrusion Detection', 'Penetration Testing'],
            learningResources: [
              {
                type: 'course',
                title: 'Network Security',
                url: 'https://example.com/network-security',
                provider: 'Cybrary',
                estimatedHours: 40,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'Security Assessment Tool',
                description: 'Build a network security assessment tool',
                difficulty: 'advanced',
                technologies: ['Python', 'Scapy', 'Nmap'],
                estimatedHours: 50
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Advanced Security & Forensics',
            description: 'Learn advanced security techniques and digital forensics',
            duration: 4,
            skills: ['Digital Forensics', 'Incident Response', 'Malware Analysis', 'Cloud Security'],
            learningResources: [
              {
                type: 'course',
                title: 'Advanced Cybersecurity',
                url: 'https://example.com/advanced-cyber',
                provider: 'SANS Institute',
                estimatedHours: 45,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Network Security', 'Cryptography', 'Penetration Testing', 'Compliance'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 26,
        recommendedPace: '3-4 hours daily',
        tags: ['cybersecurity', 'network-security', 'ethical-hacking', 'compliance']
      },

      // Blockchain Developer
      {
        roadmapId: 'blockchain-developer-001',
        jobRole: 'Blockchain Developer',
        description: 'Complete roadmap to become a professional Blockchain Developer',
        targetCompanies: ['Coinbase', 'Binance', 'Chainalysis', 'ConsenSys', 'OpenZeppelin'],
        jobType: 'private',
        skillsRequired: ['Solidity', 'Web3', 'Smart Contracts', 'Cryptography', 'DeFi'],
        technologiesRequired: ['Ethereum', 'Solidity', 'Web3.js', 'Hardhat', 'IPFS'],
        certificationsRequired: ['Certified Ethereum Developer', 'Blockchain Council Certifications'],
        isTemplate: true,
        timelineOptions: { totalDuration: 8 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Blockchain Fundamentals',
            description: 'Learn blockchain basics and cryptography',
            duration: 3,
            skills: ['Cryptography', 'Distributed Systems', 'Consensus', 'Blockchain Basics'],
            learningResources: [
              {
                type: 'course',
                title: 'Blockchain Basics',
                url: 'https://www.coursera.org/learn/blockchain-basics',
                provider: 'Coursera',
                estimatedHours: 25,
                difficulty: 'beginner'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Smart Contract Development',
            description: 'Master Solidity and smart contract development',
            duration: 4,
            skills: ['Solidity', 'Smart Contracts', 'Web3.js', 'Testing', 'Security'],
            learningResources: [
              {
                type: 'course',
                title: 'Ethereum Developer Bootcamp',
                url: 'https://example.com/ethereum-bootcamp',
                provider: 'Alchemy',
                estimatedHours: 40,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'Decentralized Voting System',
                description: 'Build a voting system on Ethereum blockchain',
                difficulty: 'advanced',
                technologies: ['Solidity', 'Web3.js', 'React', 'Hardhat'],
                estimatedHours: 55
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'DeFi & Advanced Concepts',
            description: 'Learn DeFi protocols and advanced blockchain concepts',
            duration: 4,
            skills: ['DeFi', 'DEX', 'Yield Farming', 'NFTs', 'Layer 2 Solutions'],
            learningResources: [
              {
                type: 'course',
                title: 'DeFi Development',
                url: 'https://example.com/defi-course',
                provider: 'Chainlink',
                estimatedHours: 35,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Blockchain', 'Smart Contracts', 'Cryptography', 'DeFi'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Innovation']
        },
        estimatedDuration: 22,
        recommendedPace: '4-5 hours daily',
        tags: ['blockchain', 'ethereum', 'solidity', 'defi', 'web3']
      },

      // UI/UX Designer
      {
        roadmapId: 'ui-ux-designer-001',
        jobRole: 'UI / UX Designer',
        description: 'Complete roadmap to become a professional UI/UX Designer',
        targetCompanies: ['Google', 'Meta', 'Airbnb', 'Spotify', 'Adobe'],
        jobType: 'private',
        skillsRequired: ['UI Design', 'UX Research', 'Prototyping', 'Figma', 'User Research'],
        technologiesRequired: ['Figma', 'Sketch', 'Adobe XD', 'InVision', 'Principle'],
        certificationsRequired: ['Google UX Design', 'Interaction Design Foundation'],
        isTemplate: true,
        timelineOptions: { totalDuration: 6 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Design Fundamentals',
            description: 'Learn design principles and basics',
            duration: 3,
            skills: ['Color Theory', 'Typography', 'Layout', 'Composition', 'Visual Hierarchy'],
            learningResources: [
              {
                type: 'course',
                title: 'Graphic Design Masterclass',
                url: 'https://www.coursera.org/learn/google-ux-design',
                provider: 'Coursera',
                estimatedHours: 30,
                difficulty: 'beginner'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'UI Design & Tools',
            description: 'Master UI design and design tools',
            duration: 4,
            skills: ['Figma', 'Sketch', 'Prototyping', 'Design Systems', 'Mobile Design'],
            learningResources: [
              {
                type: 'course',
                title: 'UI Design Fundamentals',
                url: 'https://example.com/ui-design-course',
                provider: 'Interaction Design Foundation',
                estimatedHours: 35,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'Mobile App Redesign',
                description: 'Redesign a mobile app with improved UX',
                difficulty: 'intermediate',
                technologies: ['Figma', 'Principle'],
                estimatedHours: 40
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'UX Research & Testing',
            description: 'Learn user research and usability testing',
            duration: 3,
            skills: ['User Research', 'Usability Testing', 'A/B Testing', 'Analytics', 'Persona Creation'],
            learningResources: [
              {
                type: 'course',
                title: 'UX Research and Testing',
                url: 'https://example.com/ux-research',
                provider: 'NNGroup',
                estimatedHours: 25,
                difficulty: 'intermediate'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['UI Design', 'UX Research', 'Prototyping', 'Design Systems'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 20,
        recommendedPace: '3-4 hours daily',
        tags: ['ui-design', 'ux-design', 'figma', 'prototyping', 'user-research']
      },

      // Product Manager
      {
        roadmapId: 'product-manager-001',
        jobRole: 'Product Manager',
        description: 'Complete roadmap to become a professional Product Manager',
        targetCompanies: ['Google', 'Meta', 'Amazon', 'Microsoft', 'Netflix'],
        jobType: 'private',
        skillsRequired: ['Product Strategy', 'Analytics', 'Agile', 'Stakeholder Management'],
        technologiesRequired: ['Jira', 'Figma', 'Google Analytics', 'SQL', 'Tableau'],
        certificationsRequired: ['Certified Scrum Product Owner', 'Pragmatic Marketing'],
        isTemplate: true,
        timelineOptions: { totalDuration: 9 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Product Fundamentals',
            description: 'Learn product management basics',
            duration: 3,
            skills: ['Product Lifecycle', 'Market Research', 'Competitive Analysis', 'Roadmapping'],
            learningResources: [
              {
                type: 'course',
                title: 'Product Management Fundamentals',
                url: 'https://www.coursera.org/learn/product-management',
                provider: 'Coursera',
                estimatedHours: 25,
                difficulty: 'beginner'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Agile & Development',
            description: 'Master agile methodologies and development processes',
            duration: 4,
            skills: ['Agile', 'Scrum', 'Kanban', 'User Stories', 'Backlog Management'],
            learningResources: [
              {
                type: 'course',
                title: 'Agile Product Management',
                url: 'https://example.com/agile-pm',
                provider: 'Scrum Alliance',
                estimatedHours: 30,
                difficulty: 'intermediate'
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Analytics & Strategy',
            description: 'Learn data-driven product decisions and strategy',
            duration: 4,
            skills: ['Data Analysis', 'A/B Testing', 'Metrics', 'Product Strategy', 'Stakeholder Management'],
            learningResources: [
              {
                type: 'course',
                title: 'Product Analytics',
                url: 'https://example.com/product-analytics',
                provider: 'Reforge',
                estimatedHours: 35,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Product Strategy', 'Analytics', 'Agile', 'Metrics'],
          behavioralTopics: ['Leadership', 'Communication', 'Problem Solving']
        },
        estimatedDuration: 22,
        recommendedPace: '3-4 hours daily',
        tags: ['product-management', 'agile', 'analytics', 'strategy']
      },

      // QA Engineer
      {
        roadmapId: 'qa-engineer-001',
        jobRole: 'QA Engineer',
        description: 'Complete roadmap to become a professional QA Engineer',
        targetCompanies: ['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix'],
        jobType: 'private',
        skillsRequired: ['Manual Testing', 'Automation', 'API Testing', 'Performance Testing'],
        technologiesRequired: ['Selenium', 'Cypress', 'Postman', 'Jira', 'TestRail'],
        certificationsRequired: ['ISTQB', 'Certified Selenium Tester'],
        isTemplate: true,
        timelineOptions: { totalDuration: 6 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Testing Fundamentals',
            description: 'Learn software testing basics and methodologies',
            duration: 3,
            skills: ['Manual Testing', 'Test Cases', 'Bug Reporting', 'Test Planning'],
            learningResources: [
              {
                type: 'course',
                title: 'Software Testing Fundamentals',
                url: 'https://www.coursera.org/learn/software-testing',
                provider: 'Coursera',
                estimatedHours: 20,
                difficulty: 'beginner'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Automation Testing',
            description: 'Master test automation tools and frameworks',
            duration: 4,
            skills: ['Selenium', 'Cypress', 'Test Automation', 'CI/CD Testing'],
            learningResources: [
              {
                type: 'course',
                title: 'Test Automation with Selenium',
                url: 'https://example.com/selenium-course',
                provider: 'Udemy',
                estimatedHours: 35,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: 'E-commerce Test Automation',
                description: 'Create automated tests for an e-commerce website',
                difficulty: 'intermediate',
                technologies: ['Selenium', 'Java', 'TestNG'],
                estimatedHours: 45
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Advanced Testing',
            description: 'Learn performance, security, and API testing',
            duration: 3,
            skills: ['Performance Testing', 'Security Testing', 'API Testing', 'Mobile Testing'],
            learningResources: [
              {
                type: 'course',
                title: 'Advanced Software Testing',
                url: 'https://example.com/advanced-testing',
                provider: 'ISTQB',
                estimatedHours: 30,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Testing Methodologies', 'Automation', 'Performance', 'Security'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Communication']
        },
        estimatedDuration: 20,
        recommendedPace: '3-4 hours daily',
        tags: ['qa', 'testing', 'automation', 'selenium', 'api-testing']
      },

      // System Architect
      {
        roadmapId: 'system-architect-001',
        jobRole: 'System Architect',
        description: 'Complete roadmap to become a professional System Architect',
        targetCompanies: ['Google', 'Microsoft', 'Amazon', 'Netflix', 'Uber'],
        jobType: 'private',
        skillsRequired: ['System Design', 'Architecture Patterns', 'Scalability', 'Security'],
        technologiesRequired: ['AWS', 'Kubernetes', 'Microservices', 'Databases', 'Monitoring'],
        certificationsRequired: ['AWS Solutions Architect', 'Togaf', 'CKA'],
        isTemplate: true,
        timelineOptions: { totalDuration: 12 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Architecture Fundamentals',
            description: 'Learn system architecture basics and principles',
            duration: 4,
            skills: ['System Design', 'Architecture Patterns', 'Scalability', 'Reliability'],
            learningResources: [
              {
                type: 'course',
                title: 'System Design Interview',
                url: 'https://example.com/system-design',
                provider: 'AlgoExpert',
                estimatedHours: 40,
                difficulty: 'intermediate'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Distributed Systems',
            description: 'Master distributed systems and microservices',
            duration: 5,
            skills: ['Microservices', 'Distributed Systems', 'Load Balancing', 'Caching'],
            learningResources: [
              {
                type: 'course',
                title: 'Distributed Systems',
                url: 'https://example.com/distributed-systems',
                provider: 'MIT',
                estimatedHours: 50,
                difficulty: 'advanced'
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Cloud Architecture',
            description: 'Learn cloud-native architecture and DevOps',
            duration: 5,
            skills: ['Cloud Architecture', 'Infrastructure as Code', 'Monitoring', 'Security'],
            learningResources: [
              {
                type: 'course',
                title: 'Cloud Architecture',
                url: 'https://example.com/cloud-architecture',
                provider: 'AWS',
                estimatedHours: 45,
                difficulty: 'advanced'
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['System Design', 'Scalability', 'Architecture', 'Distributed Systems'],
          behavioralTopics: ['Leadership', 'Communication', 'Problem Solving']
        },
        estimatedDuration: 28,
        recommendedPace: '4-5 hours daily',
        tags: ['architecture', 'system-design', 'scalability', 'distributed-systems']
      },

      // Game Developer
      {
        roadmapId: 'game-developer-001',
        jobRole: 'Game Developer',
        description: 'Complete roadmap to become a professional Game Developer',
        targetCompanies: ['Unity', 'Epic Games', 'Ubisoft', 'EA', 'Valve'],
        jobType: 'private',
        skillsRequired: ['Unity', 'C#', 'Game Design', '3D Modeling', 'Physics'],
        technologiesRequired: ['Unity', 'Unreal Engine', 'Blender', 'C#', 'C++'],
        certificationsRequired: ['Unity Certified Developer', 'Unreal Online Learning'],
        isTemplate: true,
        timelineOptions: { totalDuration: 9 },
        stages: [
          {
            stageNumber: 1,
            stageName: 'Programming Fundamentals',
            description: 'Learn programming basics for game development',
            duration: 3,
            skills: ['C#', 'Object-Oriented Programming', 'Data Structures', 'Algorithms'],
            learningResources: [
              {
                type: 'course',
                title: 'C# Programming for Beginners',
                url: 'https://example.com/csharp-course',
                provider: 'Udemy',
                estimatedHours: 25,
                difficulty: 'beginner'
              }
            ]
          },
          {
            stageNumber: 2,
            stageName: 'Unity Development',
            description: 'Master Unity game engine and development',
            duration: 5,
            skills: ['Unity', 'Game Objects', 'Physics', 'Animation', 'UI Systems'],
            learningResources: [
              {
                type: 'course',
                title: 'Unity Game Development',
                url: 'https://learn.unity.com/',
                provider: 'Unity',
                estimatedHours: 60,
                difficulty: 'intermediate'
              }
            ],
            projects: [
              {
                title: '2D Platformer Game',
                description: 'Create a complete 2D platformer game',
                difficulty: 'intermediate',
                technologies: ['Unity', 'C#'],
                estimatedHours: 50
              }
            ]
          },
          {
            stageNumber: 3,
            stageName: 'Advanced Game Development',
            description: 'Learn advanced game development techniques',
            duration: 4,
            skills: ['3D Development', 'Shaders', 'Multiplayer', 'Game AI', 'Optimization'],
            learningResources: [
              {
                type: 'course',
                title: 'Advanced Unity Development',
                url: 'https://example.com/advanced-unity',
                provider: 'Pluralsight',
                estimatedHours: 40,
                difficulty: 'advanced'
              }
            ],
            projects: [
              {
                title: 'Multiplayer RPG',
                description: 'Build a multiplayer RPG game',
                difficulty: 'advanced',
                technologies: ['Unity', 'Photon', 'C#'],
                estimatedHours: 80
              }
            ]
          }
        ],
        interviewPrep: {
          technicalTopics: ['Game Development', 'Unity', 'C#', 'Game Design', 'Optimization'],
          behavioralTopics: ['Teamwork', 'Problem Solving', 'Creativity']
        },
        estimatedDuration: 24,
        recommendedPace: '4-5 hours daily',
        tags: ['game-development', 'unity', 'csharp', '3d-modeling']
      }
    ];

    await CareerRoadmap.insertMany(roadmaps);
    console.log(`✅ Seeded ${roadmaps.length} comprehensive career roadmaps`);

  } catch (error) {
    console.error('❌ Error seeding career roadmaps:', error);
  }
};

module.exports = { seedCareerRoadmaps };
