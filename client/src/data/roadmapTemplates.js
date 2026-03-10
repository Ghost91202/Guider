/**
 * Career Roadmap Templates
 * Predefined learning paths for different career goals
 */

export const ROADMAP_TEMPLATES = {
  frontend: {
    id: 'frontend-developer',
    title: 'Frontend Developer Roadmap',
    description: 'Complete learning path to become a professional frontend developer',
    icon: '🎨',
    color: '#3b82f6',
    stages: [
      {
        stage: 1,
        name: 'HTML & CSS Fundamentals',
        duration: '4 weeks',
        skills: ['HTML5', 'CSS3', 'Responsive Design', 'Accessibility'],
        nodes: [
          { title: 'HTML Basics', description: 'Learn semantic HTML', hours: 20 },
          { title: 'CSS Styling', description: 'Master CSS selectors and layouts', hours: 30 },
          { title: 'Flexbox & Grid', description: 'Advanced layout techniques', hours: 25 },
          { title: 'Responsive Design', description: 'Mobile-first approach', hours: 20 },
        ],
      },
      {
        stage: 2,
        name: 'JavaScript Fundamentals',
        duration: '6 weeks',
        skills: ['JavaScript ES6+', 'DOM Manipulation', 'Async Programming', 'APIs'],
        nodes: [
          { title: 'JavaScript Basics', description: 'Variables, operators, control flow', hours: 30 },
          { title: 'Functions & Scope', description: 'Function declarations and closures', hours: 25 },
          { title: 'DOM Manipulation', description: 'Interact with HTML elements', hours: 30 },
          { title: 'Async JavaScript', description: 'Promises, async/await, callbacks', hours: 25 },
          { title: 'Fetch API', description: 'Make HTTP requests', hours: 20 },
        ],
      },
      {
        stage: 3,
        name: 'React Fundamentals',
        duration: '6 weeks',
        skills: ['React', 'JSX', 'Components', 'Hooks', 'State Management'],
        nodes: [
          { title: 'React Basics', description: 'Components, JSX, props', hours: 25 },
          { title: 'React Hooks', description: 'useState, useEffect, custom hooks', hours: 30 },
          { title: 'Component Patterns', description: 'Composition, children, render props', hours: 25 },
          { title: 'React Router', description: 'Client-side routing', hours: 20 },
          { title: 'State Management', description: 'Redux, Context API, Zustand', hours: 30 },
        ],
      },
      {
        stage: 4,
        name: 'Advanced Frontend',
        duration: '4 weeks',
        skills: ['Performance', 'Testing', 'TypeScript', 'Build Tools'],
        nodes: [
          { title: 'TypeScript', description: 'Type safety in JavaScript', hours: 25 },
          { title: 'Testing (Jest)', description: 'Unit and integration testing', hours: 20 },
          { title: 'Performance Optimization', description: 'Code splitting, lazy loading', hours: 25 },
          { title: 'Build Tools', description: 'Webpack, Vite, bundling', hours: 20 },
        ],
      },
    ],
  },

  backend: {
    id: 'backend-developer',
    title: 'Backend Developer Roadmap',
    description: 'Path to mastering server-side development',
    icon: '⚙️',
    color: '#10b981',
    stages: [
      {
        stage: 1,
        name: 'Programming Fundamentals',
        duration: '4 weeks',
        skills: ['Data Structures', 'Algorithms', 'OOP', 'Design Patterns'],
        nodes: [
          { title: 'Data Structures', description: 'Arrays, linked lists, trees, graphs', hours: 30 },
          { title: 'Algorithms', description: 'Sorting, searching, complexity analysis', hours: 30 },
          { title: 'OOP Concepts', description: 'Classes, inheritance, polymorphism', hours: 25 },
          { title: 'Design Patterns', description: 'Common design patterns', hours: 20 },
        ],
      },
      {
        stage: 2,
        name: 'Node.js & Express',
        duration: '5 weeks',
        skills: ['Node.js', 'Express.js', 'REST APIs', 'Middleware'],
        nodes: [
          { title: 'Node.js Runtime', description: 'Event loop, modules, npm', hours: 25 },
          { title: 'Express Framework', description: 'Routing, middleware, request handling', hours: 30 },
          { title: 'REST API Design', description: 'HTTP methods, status codes, endpoints', hours: 25 },
          { title: 'Error Handling', description: 'Middleware error handling, logging', hours: 20 },
        ],
      },
      {
        stage: 3,
        name: 'Database & Storage',
        duration: '5 weeks',
        skills: ['SQL', 'MongoDB', 'Database Design', 'Query Optimization'],
        nodes: [
          { title: 'SQL Basics', description: 'CRUD operations, joins, aggregations', hours: 30 },
          { title: 'MongoDB', description: 'Document databases, schemas', hours: 25 },
          { title: 'Database Design', description: 'Normalization, foreign keys, indexing', hours: 25 },
          { title: 'ORMs & ODMs', description: 'Mongoose, Sequelize, migrations', hours: 20 },
        ],
      },
      {
        stage: 4,
        name: 'Advanced Backend',
        duration: '5 weeks',
        skills: ['Authentication', 'Caching', 'Testing', 'Deployment'],
        nodes: [
          { title: 'Authentication & Security', description: 'JWT, OAuth, password hashing', hours: 25 },
          { title: 'Caching (Redis)', description: 'In-memory caching strategies', hours: 20 },
          { title: 'Testing', description: 'Unit tests, integration tests', hours: 25 },
          { title: 'Deployment & DevOps', description: 'Docker, CI/CD, cloud deployment', hours: 25 },
        ],
      },
    ],
  },

  fullstack: {
    id: 'fullstack-developer',
    title: 'Full Stack Developer Roadmap',
    description: 'Complete path to become a full stack web developer',
    icon: '🌐',
    color: '#f59e0b',
    stages: [
      {
        stage: 1,
        name: 'Web Fundamentals',
        duration: '4 weeks',
        skills: ['HTML', 'CSS', 'HTTP', 'Browser APIs'],
        nodes: [
          { title: 'HTML & CSS', description: 'Semantic markup and styling', hours: 30 },
          { title: 'HTTP Protocol', description: 'Request/response, headers, status codes', hours: 15 },
          { title: 'Browser APIs', description: 'Local storage, geolocation, fetch', hours: 20 },
        ],
      },
      {
        stage: 2,
        name: 'Frontend Development',
        duration: '8 weeks',
        skills: ['JavaScript', 'React', 'Routing', 'State Management'],
        nodes: [
          { title: 'JavaScript Mastery', description: 'ES6+, functional programming', hours: 40 },
          { title: 'React & Hooks', description: 'Components, state, side effects', hours: 40 },
          { title: 'Frontend Routing', description: 'React Router, SPA navigation', hours: 20 },
          { title: 'Global State', description: 'Redux, Context, or other solutions', hours: 25 },
        ],
      },
      {
        stage: 3,
        name: 'Backend Development',
        duration: '8 weeks',
        skills: ['Node.js', 'Databases', 'APIs', 'Authentication'],
        nodes: [
          { title: 'Node.js & Express', description: 'Server setup, routing, middleware', hours: 35 },
          { title: 'Databases', description: 'SQL and NoSQL databases', hours: 40 },
          { title: 'REST & GraphQL APIs', description: 'API design and implementation', hours: 30 },
          { title: 'Auth & Security', description: 'JWT, OAuth, encryption', hours: 25 },
        ],
      },
      {
        stage: 4,
        name: 'DevOps & Deployment',
        duration: '3 weeks',
        skills: ['Docker', 'CI/CD', 'Cloud Services', 'Monitoring'],
        nodes: [
          { title: 'Docker & Containers', description: 'Containerization basics', hours: 20 },
          { title: 'CI/CD Pipelines', description: 'Automated testing and deployment', hours: 25 },
          { title: 'Cloud Deployment', description: 'AWS, GCP, or Azure', hours: 20 },
        ],
      },
    ],
  },

  devops: {
    id: 'devops-engineer',
    title: 'DevOps Engineer Roadmap',
    description: 'Master infrastructure, automation, and deployment',
    icon: '🚀',
    color: '#ef4444',
    stages: [
      {
        stage: 1,
        name: 'Linux & Networking',
        duration: '4 weeks',
        skills: ['Linux', 'Shell Scripting', 'Networking', 'Security'],
        nodes: [
          { title: 'Linux System Admin', description: 'File systems, users, permissions', hours: 35 },
          { title: 'Bash Scripting', description: 'Shell scripts, automation', hours: 30 },
          { title: 'Networking Basics', description: 'TCP/IP, DNS, firewalls', hours: 25 },
        ],
      },
      {
        stage: 2,
        name: 'Containerization & Orchestration',
        duration: '5 weeks',
        skills: ['Docker', 'Kubernetes', 'Container Registry'],
        nodes: [
          { title: 'Docker Mastery', description: 'Images, containers, docker-compose', hours: 40 },
          { title: 'Kubernetes Basics', description: 'Pods, services, deployments', hours: 40 },
          { title: 'Container Registries', description: 'Docker Hub, private registries', hours: 15 },
        ],
      },
      {
        stage: 3,
        name: 'CI/CD & Infrastructure',
        duration: '5 weeks',
        skills: ['Jenkins', 'GitLab CI', 'Infrastructure as Code', 'Cloud'],
        nodes: [
          { title: 'CI/CD Pipelines', description: 'Jenkins, GitLab CI, GitHub Actions', hours: 40 },
          { title: 'Infrastructure as Code', description: 'Terraform, Ansible, CloudFormation', hours: 35 },
          { title: 'Cloud Services', description: 'AWS, GCP, Azure fundamentals', hours: 30 },
        ],
      },
      {
        stage: 4,
        name: 'Monitoring & Observability',
        duration: '4 weeks',
        skills: ['Monitoring', 'Logging', 'Alerting', 'Performance'],
        nodes: [
          { title: 'Prometheus & Grafana', description: 'Metrics and monitoring', hours: 25 },
          { title: 'ELK Stack', description: 'Logging and log analysis', hours: 25 },
          { title: 'Alerting & On-Call', description: 'Alert management, incident response', hours: 20 },
        ],
      },
    ],
  },

  datascience: {
    id: 'data-scientist',
    title: 'Data Scientist Roadmap',
    description: 'Path to mastering data science and analytics',
    icon: '📊',
    color: '#8b5cf6',
    stages: [
      {
        stage: 1,
        name: 'Math & Statistics',
        duration: '6 weeks',
        skills: ['Linear Algebra', 'Calculus', 'Probability', 'Statistics'],
        nodes: [
          { title: 'Linear Algebra', description: 'Vectors, matrices, decompositions', hours: 40 },
          { title: 'Calculus', description: 'Derivatives, gradients, optimization', hours: 35 },
          { title: 'Probability & Statistics', description: 'Distributions, hypothesis testing', hours: 40 },
        ],
      },
      {
        stage: 2,
        name: 'Python & Data Manipulation',
        duration: '5 weeks',
        skills: ['Python', 'NumPy', 'Pandas', 'SQL'],
        nodes: [
          { title: 'Python Basics', description: 'Syntax, control flow, OOP', hours: 30 },
          { title: 'NumPy & SciPy', description: 'Numerical computing', hours: 30 },
          { title: 'Pandas', description: 'Data manipulation and cleaning', hours: 30 },
          { title: 'SQL for Data', description: 'Querying databases', hours: 20 },
        ],
      },
      {
        stage: 3,
        name: 'Machine Learning',
        duration: '8 weeks',
        skills: ['Scikit-learn', 'ML Algorithms', 'Feature Engineering', 'Model Evaluation'],
        nodes: [
          { title: 'ML Fundamentals', description: 'Supervised vs unsupervised learning', hours: 25 },
          { title: 'Regression & Classification', description: 'Linear, logistic, decision trees', hours: 40 },
          { title: 'Feature Engineering', description: 'Feature selection and extraction', hours: 30 },
          { title: 'Model Evaluation', description: 'Cross-validation, metrics, hyperparameter tuning', hours: 30 },
        ],
      },
      {
        stage: 4,
        name: 'Deep Learning & Advanced Topics',
        duration: '6 weeks',
        skills: ['Neural Networks', 'TensorFlow', 'NLP', 'Time Series'],
        nodes: [
          { title: 'Neural Networks', description: 'Deep learning basics', hours: 35 },
          { title: 'TensorFlow & Keras', description: 'Deep learning frameworks', hours: 35 },
          { title: 'NLP', description: 'Text processing, embeddings', hours: 30 },
          { title: 'Advanced Topics', description: 'Reinforcement learning, GANs', hours: 25 },
        ],
      },
    ],
  },

  machinelearning: {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer Roadmap',
    description: 'Become an expert in ML systems and deployment',
    icon: '🤖',
    color: '#06b6d4',
    stages: [
      {
        stage: 1,
        name: 'Foundation',
        duration: '5 weeks',
        skills: ['Python', 'Math', 'ML Basics'],
        nodes: [
          { title: 'Advanced Python', description: 'Performance optimization, libraries', hours: 30 },
          { title: 'Mathematics for ML', description: 'Linear algebra, calculus, probability', hours: 40 },
          { title: 'ML Theory', description: 'Bias-variance, regularization, optimization', hours: 30 },
        ],
      },
      {
        stage: 2,
        name: 'Classical ML & Data Preparation',
        duration: '5 weeks',
        skills: ['Scikit-learn', 'Feature Engineering', 'Data Pipelines'],
        nodes: [
          { title: 'Scikit-learn Mastery', description: 'All algorithms and tools', hours: 40 },
          { title: 'Feature Engineering', description: 'Advanced feature creation', hours: 35 },
          { title: 'Data Pipelines', description: 'ETL, data validation, preprocessing', hours: 30 },
        ],
      },
      {
        stage: 3,
        name: 'Deep Learning & Production',
        duration: '6 weeks',
        skills: ['TensorFlow', 'PyTorch', 'Model Optimization', 'MLOps'],
        nodes: [
          { title: 'TensorFlow & PyTorch', description: 'Deep learning frameworks', hours: 40 },
          { title: 'Model Optimization', description: 'Pruning, quantization, distillation', hours: 30 },
          { title: 'ML Deployment', description: 'Containerization, APIs, scaling', hours: 30 },
          { title: 'MLOps', description: 'Experiment tracking, model registry, monitoring', hours: 25 },
        ],
      },
    ],
  },

  cloudeng: {
    id: 'cloud-engineer',
    title: 'Cloud Engineer Roadmap',
    description: 'Master cloud architecture and services',
    icon: '☁️',
    color: '#fbbf24',
    stages: [
      {
        stage: 1,
        name: 'Cloud Fundamentals',
        duration: '3 weeks',
        skills: ['Cloud Concepts', 'Virtualization', 'Networking'],
        nodes: [
          { title: 'Cloud Computing Basics', description: 'IaaS, PaaS, SaaS models', hours: 20 },
          { title: 'Virtualization', description: 'Virtual machines, hypervisors', hours: 20 },
          { title: 'Cloud Networking', description: 'VPCs, subnets, security groups', hours: 25 },
        ],
      },
      {
        stage: 2,
        name: 'AWS Mastery',
        duration: '6 weeks',
        skills: ['EC2', 'S3', 'RDS', 'Lambda', 'VPC'],
        nodes: [
          { title: 'EC2 & Auto Scaling', description: 'Compute instances and scaling', hours: 30 },
          { title: 'S3 & Storage Services', description: 'Object storage and data services', hours: 25 },
          { title: 'RDS & Databases', description: 'Managed database services', hours: 25 },
          { title: 'Lambda & Serverless', description: 'Serverless computing', hours: 25 },
          { title: 'VPC & Networking', description: 'Network architecture', hours: 20 },
        ],
      },
      {
        stage: 3,
        name: 'Advanced Cloud Architecture',
        duration: '5 weeks',
        skills: ['IaC', 'Microservices', 'Containers', 'Security'],
        nodes: [
          { title: 'Infrastructure as Code', description: 'Terraform, CloudFormation', hours: 35 },
          { title: 'Microservices Architecture', description: 'Service design patterns', hours: 30 },
          { title: 'Container Services (ECS/EKS)', description: 'Container orchestration on AWS', hours: 30 },
          { title: 'Cloud Security', description: 'IAM, encryption, compliance', hours: 25 },
        ],
      },
    ],
  },

  cybersecurity: {
    id: 'cybersecurity-engineer',
    title: 'Cybersecurity Engineer Roadmap',
    description: 'Protect systems and networks from threats',
    icon: '🔒',
    color: '#dc2626',
    stages: [
      {
        stage: 1,
        name: 'Security Fundamentals',
        duration: '4 weeks',
        skills: ['CIA Triad', 'Cryptography', 'Network Security', 'Threats'],
        nodes: [
          { title: 'Security Principles', description: 'CIA triad, defense in depth', hours: 25 },
          { title: 'Cryptography', description: 'Encryption, hashing, digital signatures', hours: 35 },
          { title: 'Network Security', description: 'Protocols, firewalls, IDS/IPS', hours: 30 },
          { title: 'Threat Landscape', description: 'Common attacks and vulnerabilities', hours: 20 },
        ],
      },
      {
        stage: 2,
        name: 'Hands-on Security Tools',
        duration: '5 weeks',
        skills: ['Penetration Testing', 'Vulnerability Assessment', 'SOC Tools'],
        nodes: [
          { title: 'Penetration Testing', description: 'Ethical hacking, test methodologies', hours: 40 },
          { title: 'Vulnerability Scanning', description: 'Tools, reporting, remediation', hours: 30 },
          { title: 'SIEM & Monitoring', description: 'Security information and event management', hours: 30 },
          { title: 'Forensics & Incident Response', description: 'Investigation and response', hours: 25 },
        ],
      },
      {
        stage: 3,
        name: 'Advanced Security',
        duration: '4 weeks',
        skills: ['Application Security', 'Cloud Security', 'Compliance'],
        nodes: [
          { title: 'Application Security', description: 'OWASP Top 10, secure coding', hours: 30 },
          { title: 'Cloud Security', description: 'AWS/Azure security services', hours: 25 },
          { title: 'Compliance & Standards', description: 'ISO 27001, GDPR, PCI-DSS', hours: 25 },
        ],
      },
    ],
  },

  mobile: {
    id: 'mobile-developer',
    title: 'Mobile App Developer Roadmap',
    description: 'Build iOS and Android applications',
    icon: '📱',
    color: '#06b6d4',
    stages: [
      {
        stage: 1,
        name: 'Mobile Fundamentals',
        duration: '3 weeks',
        skills: ['Mobile UI/UX', 'Platform Basics', 'Navigation'],
        nodes: [
          { title: 'Mobile UI Principles', description: 'Responsive design, touch interfaces', hours: 25 },
          { title: 'Platform Fundamentals', description: 'iOS vs Android differences', hours: 20 },
          { title: 'Navigation Patterns', description: 'Navigation stacks, tabs, drawers', hours: 20 },
        ],
      },
      {
        stage: 2,
        name: 'Native Development',
        duration: '8 weeks',
        skills: ['Swift/Kotlin', 'Native APIs', 'Databases', 'Networking'],
        nodes: [
          { title: 'Swift (iOS)', description: 'Language, UIKit, SwiftUI', hours: 50 },
          { title: 'Kotlin (Android)', description: 'Language, Jetpack, Compose', hours: 50 },
          { title: 'Local Storage', description: 'Core Data, SharedPreferences, Realm', hours: 25 },
          { title: 'Networking', description: 'HTTP, APIs, background tasks', hours: 30 },
        ],
      },
      {
        stage: 3,
        name: 'Cross-Platform Development',
        duration: '5 weeks',
        skills: ['React Native', 'Flutter', 'State Management'],
        nodes: [
          { title: 'React Native', description: 'Cross-platform mobile development', hours: 40 },
          { title: 'Flutter', description: 'Dart and Flutter framework', hours: 40 },
          { title: 'State Management', description: 'Redux, Provider, Bloc pattern', hours: 25 },
        ],
      },
      {
        stage: 4,
        name: 'Advanced Mobile',
        duration: '3 weeks',
        skills: ['Performance', 'Testing', 'App Distribution'],
        nodes: [
          { title: 'Performance Optimization', description: 'Memory, battery, UI performance', hours: 25 },
          { title: 'Testing', description: 'Unit, integration, UI testing', hours: 25 },
          { title: 'App Store Deployment', description: 'Distribution, versioning, analytics', hours: 20 },
        ],
      },
    ],
  },

  uiux: {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer Roadmap',
    description: 'Master user interface and experience design',
    icon: '🎨',
    color: '#ec4899',
    stages: [
      {
        stage: 1,
        name: 'Design Fundamentals',
        duration: '4 weeks',
        skills: ['Design Principles', 'Color Theory', 'Typography', 'Layout'],
        nodes: [
          { title: 'Design Principles', description: 'Balance, contrast, emphasis, movement', hours: 30 },
          { title: 'Color Theory', description: 'Color harmony, psychology, accessibility', hours: 25 },
          { title: 'Typography', description: 'Font selection, hierarchy, readability', hours: 25 },
          { title: 'Layout & Grids', description: 'Grid systems, white space, composition', hours: 25 },
        ],
      },
      {
        stage: 2,
        name: 'UX Research & Design Process',
        duration: '4 weeks',
        skills: ['User Research', 'Wireframing', 'Prototyping', 'User Testing'],
        nodes: [
          { title: 'User Research', description: 'Interviews, surveys, user personas', hours: 30 },
          { title: 'Wireframing', description: 'Low-fidelity layouts, information architecture', hours: 25 },
          { title: 'Prototyping', description: 'Interactive prototypes, user flows', hours: 30 },
          { title: 'User Testing', description: 'Usability testing, feedback collection', hours: 20 },
        ],
      },
      {
        stage: 3,
        name: 'UI Design & Tools',
        duration: '4 weeks',
        skills: ['Figma', 'Design Systems', 'High-Fidelity Design'],
        nodes: [
          { title: 'Figma Mastery', description: 'Design, prototyping, collaboration', hours: 35 },
          { title: 'Design Systems', description: 'Component libraries, style guides', hours: 30 },
          { title: 'High-Fidelity Design', description: 'Visual design, micro-interactions', hours: 30 },
          { title: 'Design Handoff', description: 'Developer collaboration, specs', hours: 15 },
        ],
      },
      {
        stage: 4,
        name: 'Specialized Skills',
        duration: '3 weeks',
        skills: ['Animation', 'Accessibility', 'Web Design', 'Design Thinking'],
        nodes: [
          { title: 'Motion Design', description: 'Animations, transitions, interactions', hours: 25 },
          { title: 'Accessibility Design', description: 'WCAG, inclusive design', hours: 20 },
          { title: 'Web Design', description: 'Responsive web design, CSS basics', hours: 25 },
        ],
      },
    ],
  },
};

export const getTemplateById = (id) => {
  for (const key in ROADMAP_TEMPLATES) {
    if (ROADMAP_TEMPLATES[key].id === id) {
      return ROADMAP_TEMPLATES[key];
    }
  }
  return null;
};

export const getAllTemplates = () => {
  return Object.values(ROADMAP_TEMPLATES);
};

/**
 * Convert template to canvas nodes and edges
 */
export const templateToCanvasNodes = (template) => {
  const nodes = [];
  const edges = [];
  let nodeIndex = 0;

  // Create stage nodes and learning nodes
  template.stages.forEach((stage, stageIdx) => {
    // Stage header node
    const stageNode = {
      id: `stage-${stageIdx}`,
      type: 'roadmap',
      position: { x: stageIdx * 300, y: 0 },
      data: {
        title: stage.name,
        description: stage.duration,
        difficulty: 'intermediate',
        estimatedHours: stage.nodes.reduce((sum, node) => sum + (node.hours || 20), 0),
      },
    };
    nodes.push(stageNode);

    // Learning nodes for this stage
    stage.nodes.forEach((nodeData, nodeIdx) => {
      const learnNode = {
        id: `node-${stageIdx}-${nodeIdx}`,
        type: 'roadmap',
        position: { x: stageIdx * 300, y: 80 + nodeIdx * 100 },
        data: {
          title: nodeData.title,
          description: nodeData.description,
          difficulty: 'beginner',
          estimatedHours: nodeData.hours || 20,
        },
      };
      nodes.push(learnNode);

      // Connection from stage to learning node
      edges.push({
        id: `edge-stage-${stageIdx}-${nodeIdx}`,
        source: `stage-${stageIdx}`,
        target: `node-${stageIdx}-${nodeIdx}`,
        type: 'default',
        animated: true,
      });

      // Connection to next stage (first node only)
      if (nodeIdx === stage.nodes.length - 1 && stageIdx < template.stages.length - 1) {
        edges.push({
          id: `edge-stage-${stageIdx}-to-${stageIdx + 1}`,
          source: learnNode.id,
          target: `stage-${stageIdx + 1}`,
          type: 'default',
          animated: true,
        });
      }
    });
  });

  return { nodes, edges };
};
