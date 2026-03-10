import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiChevronRight, FiBook, FiCode, FiTarget, FiCheckCircle, FiClock, FiAward,
  FiLink, FiDownload, FiPlay, FiChevronDown, FiMap
} from 'react-icons/fi';

function JobRoadmaps() {
  const navigate = useNavigate();
  const isDarkTheme = localStorage.getItem('theme') === 'dark' || true;

  const [selectedRole, setSelectedRole] = useState('backend');
  const [expandedStage, setExpandedStage] = useState(0);
  const [trackedProgress, setTrackedProgress] = useState({
    backend: { stage1: 70, stage2: 45, stage3: 20, stage4: 0, stage5: 0 },
    frontend: { stage1: 60, stage2: 35, stage3: 15, stage4: 0, stage5: 0 },
    fullstack: { stage1: 50, stage2: 30, stage3: 10, stage4: 0, stage5: 0 },
    datascience: { stage1: 40, stage2: 20, stage3: 5, stage4: 0, stage5: 0 },
    devops: { stage1: 55, stage2: 25, stage3: 8, stage4: 0, stage5: 0 }
  });

  const roadmaps = {
    backend: {
      name: 'Backend Developer',
      description: '30-day comprehensive backend development roadmap',
      color: '#0ea5e9',
      bgColor: '#0c4a6e',
      stages: [
        {
          id: 1,
          name: 'Fundamentals',
          duration: 'Days 1-7',
          skills: ['Node.js Basics', 'Express Framework', 'REST APIs', 'Database Design'],
          resources: [
            { title: 'Node.js Official Docs', type: 'documentation', link: '#', hours: 8 },
            { title: 'Express.js Tutorial', type: 'video', link: '#', hours: 5 },
            { title: 'Database Design Patterns', type: 'article', link: '#', hours: 4 }
          ],
          challenges: ['Build a simple API', 'Design a database schema', 'Connect to DB'],
          completed: 70
        },
        {
          id: 2,
          name: 'Intermediate Concepts',
          duration: 'Days 8-15',
          skills: ['Authentication', 'Authorization', 'Middleware', 'Error Handling'],
          resources: [
            { title: 'JWT Authentication Guide', type: 'documentation', link: '#', hours: 6 },
            { title: 'Advanced Express Patterns', type: 'video', link: '#', hours: 7 },
            { title: 'Error Handling Best Practices', type: 'article', link: '#', hours: 3 }
          ],
          challenges: ['Implement JWT authentication', 'Build custom middleware', 'Create error handler'],
          completed: 45
        },
        {
          id: 3,
          name: 'Advanced Topics',
          duration: 'Days 16-22',
          skills: ['Caching', 'Message Queues', 'Microservices', 'Testing'],
          resources: [
            { title: 'Redis Caching', type: 'documentation', link: '#', hours: 8 },
            { title: 'Microservices Architecture', type: 'video', link: '#', hours: 9 },
            { title: 'Unit Testing Guide', type: 'article', link: '#', hours: 5 }
          ],
          challenges: ['Implement caching layer', 'Build microservice architecture', 'Write unit tests'],
          completed: 20
        },
        {
          id: 4,
          name: 'System Design',
          duration: 'Days 23-27',
          skills: ['Scalability', 'High Availability', 'Load Balancing', 'Database Optimization'],
          resources: [
            { title: 'System Design Primer', type: 'documentation', link: '#', hours: 10 },
            { title: 'Scaling Web Applications', type: 'video', link: '#', hours: 8 }
          ],
          challenges: ['Design a scalable system', 'Optimize database queries'],
          completed: 0
        },
        {
          id: 5,
          name: 'Interview Preparation',
          duration: 'Days 28-30',
          skills: ['Interview Questions', 'Problem Solving', 'Code Review'],
          resources: [
            { title: 'Backend Interview Questions', type: 'documentation', link: '#', hours: 6 },
            { title: 'Mock Interview Session', type: 'video', link: '#', hours: 4 }
          ],
          challenges: ['Complete mock interview', 'Solve coding challenges'],
          completed: 0
        }
      ]
    },
    frontend: {
      name: 'Frontend Developer',
      description: '30-day comprehensive frontend development roadmap',
      color: '#06b6d4',
      bgColor: '#164e63',
      stages: [
        {
          id: 1,
          name: 'Fundamentals',
          duration: 'Days 1-7',
          skills: ['HTML5', 'CSS3', 'JavaScript Basics', 'DOM Manipulation'],
          resources: [
            { title: 'HTML5 Guide', type: 'documentation', link: '#', hours: 6 },
            { title: 'CSS3 Tutorial', type: 'video', link: '#', hours: 7 },
            { title: 'JavaScript Fundamentals', type: 'article', link: '#', hours: 8 }
          ],
          challenges: ['Build responsive layout', 'Create CSS animations', 'DOM manipulation'],
          completed: 60
        },
        {
          id: 2,
          name: 'React Basics',
          duration: 'Days 8-15',
          skills: ['Components', 'Props & State', 'Hooks', 'Event Handling'],
          resources: [
            { title: 'React Official Docs', type: 'documentation', link: '#', hours: 8 },
            { title: 'React Hooks Deep Dive', type: 'video', link: '#', hours: 6 }
          ],
          challenges: ['Build functional components', 'Manage state with hooks'],
          completed: 35
        },
        {
          id: 3,
          name: 'Advanced Topics',
          duration: 'Days 16-22',
          skills: ['Context API', 'Performance Optimization', 'Testing', 'Routing'],
          resources: [
            { title: 'Advanced React Patterns', type: 'documentation', link: '#', hours: 7 },
            { title: 'React Testing Library', type: 'video', link: '#', hours: 6 }
          ],
          challenges: ['Implement routing', 'Write component tests'],
          completed: 15
        },
        {
          id: 4,
          name: 'Build Projects',
          duration: 'Days 23-27',
          skills: ['Full Project Development', 'API Integration', 'Deployment'],
          resources: [
            { title: 'Project Best Practices', type: 'documentation', link: '#', hours: 8 }
          ],
          challenges: ['Build full-featured app', 'Deploy to production'],
          completed: 0
        },
        {
          id: 5,
          name: 'Interview Prep',
          duration: 'Days 28-30',
          skills: ['Interview Questions', 'Live Coding', 'System Design'],
          resources: [
            { title: 'Frontend Interview Guide', type: 'documentation', link: '#', hours: 6 }
          ],
          challenges: ['Complete mock interview'],
          completed: 0
        }
      ]
    },
    fullstack: {
      name: 'Full Stack Developer',
      description: '30-day comprehensive fullstack development roadmap',
      color: '#14b8a6',
      bgColor: '#134e4a',
      stages: [
        {
          id: 1,
          name: 'Web Fundamentals',
          duration: 'Days 1-6',
          skills: ['HTML5', 'CSS3', 'JavaScript ES6+', 'HTTP/REST'],
          resources: [
            { title: 'Web Fundamentals', type: 'documentation', link: '#', hours: 8 }
          ],
          challenges: ['Build responsive pages'],
          completed: 50
        },
        {
          id: 2,
          name: 'Frontend & Backend',
          duration: 'Days 7-14',
          skills: ['React', 'Node.js', 'Express', 'MongoDB'],
          resources: [
            { title: 'MERN Stack Guide', type: 'documentation', link: '#', hours: 12 }
          ],
          challenges: ['Build MERN app'],
          completed: 30
        },
        {
          id: 3,
          name: 'Database & APIs',
          duration: 'Days 15-21',
          skills: ['Database Design', 'API Development', 'Authentication'],
          resources: [
            { title: 'Database Design', type: 'documentation', link: '#', hours: 10 }
          ],
          challenges: ['Design and build APIs'],
          completed: 10
        },
        {
          id: 4,
          name: 'Deployment & Scaling',
          duration: 'Days 22-27',
          skills: ['DevOps Basics', 'Docker', 'CI/CD', 'Cloud Platforms'],
          resources: [
            { title: 'DevOps Guide', type: 'documentation', link: '#', hours: 8 }
          ],
          challenges: ['Deploy application'],
          completed: 0
        },
        {
          id: 5,
          name: 'Interview Prep',
          duration: 'Days 28-30',
          skills: ['System Design', 'Interview Questions'],
          resources: [
            { title: 'Interview Guide', type: 'documentation', link: '#', hours: 6 }
          ],
          challenges: ['Mock interviews'],
          completed: 0
        }
      ]
    },
    datascience: {
      name: 'Data Scientist',
      description: '30-day comprehensive data science roadmap',
      color: '#f59e0b',
      bgColor: '#78350f',
      stages: [
        {
          id: 1,
          name: 'Python Basics',
          duration: 'Days 1-7',
          skills: ['Python Syntax', 'Libraries', 'Data Structures'],
          resources: [
            { title: 'Python Guide', type: 'documentation', link: '#', hours: 8 }
          ],
          challenges: ['Build Python projects'],
          completed: 40
        },
        {
          id: 2,
          name: 'Data Analysis',
          duration: 'Days 8-15',
          skills: ['Pandas', 'NumPy', 'Data Cleaning', 'Visualization'],
          resources: [
            { title: 'Pandas Tutorial', type: 'documentation', link: '#', hours: 10 }
          ],
          challenges: ['Analyze datasets'],
          completed: 20
        },
        {
          id: 3,
          name: 'Machine Learning',
          duration: 'Days 16-22',
          skills: ['Scikit-learn', 'ML Algorithms', 'Model Evaluation'],
          resources: [
            { title: 'ML Guide', type: 'documentation', link: '#', hours: 12 }
          ],
          challenges: ['Build ML models'],
          completed: 5
        },
        {
          id: 4,
          name: 'Deep Learning',
          duration: 'Days 23-27',
          skills: ['TensorFlow', 'Neural Networks', 'NLP & CV'],
          resources: [
            { title: 'Deep Learning', type: 'documentation', link: '#', hours: 10 }
          ],
          challenges: ['Build neural networks'],
          completed: 0
        },
        {
          id: 5,
          name: 'Interview Prep',
          duration: 'Days 28-30',
          skills: ['Technical Questions', 'Case Studies'],
          resources: [
            { title: 'DS Interview Guide', type: 'documentation', link: '#', hours: 6 }
          ],
          challenges: ['Mock interviews'],
          completed: 0
        }
      ]
    },
    devops: {
      name: 'DevOps Engineer',
      description: '30-day comprehensive DevOps roadmap',
      color: '#8b5cf6',
      bgColor: '#3730a3',
      stages: [
        {
          id: 1,
          name: 'Linux Fundamentals',
          duration: 'Days 1-7',
          skills: ['Linux Commands', 'Shell Scripting', 'File Systems'],
          resources: [
            { title: 'Linux Guide', type: 'documentation', link: '#', hours: 8 }
          ],
          challenges: ['Master Linux'],
          completed: 55
        },
        {
          id: 2,
          name: 'Docker & Containers',
          duration: 'Days 8-15',
          skills: ['Docker Basics', 'Docker Compose', 'Container Orchestration'],
          resources: [
            { title: 'Docker Guide', type: 'documentation', link: '#', hours: 10 }
          ],
          challenges: ['Containerize applications'],
          completed: 25
        },
        {
          id: 3,
          name: 'Kubernetes & Deployment',
          duration: 'Days 16-22',
          skills: ['Kubernetes', 'CI/CD Pipelines', 'Infrastructure as Code'],
          resources: [
            { title: 'Kubernetes Guide', type: 'documentation', link: '#', hours: 12 }
          ],
          challenges: ['Deploy on Kubernetes'],
          completed: 8
        },
        {
          id: 4,
          name: 'Monitoring & Logging',
          duration: 'Days 23-27',
          skills: ['Prometheus', 'ELK Stack', 'Alerting'],
          resources: [
            { title: 'Monitoring Guide', type: 'documentation', link: '#', hours: 8 }
          ],
          challenges: ['Setup monitoring'],
          completed: 0
        },
        {
          id: 5,
          name: 'Interview Prep',
          duration: 'Days 28-30',
          skills: ['DevOps Questions', 'Case Studies'],
          resources: [
            { title: 'DevOps Interview', type: 'documentation', link: '#', hours: 6 }
          ],
          challenges: ['Mock interviews'],
          completed: 0
        }
      ]
    }
  };

  const currentRoadmap = roadmaps[selectedRole];
  const progressKey = selectedRole;

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0c4a6e 100%)' }}>
      {/* Header */}
      <div className="border-b" style={{ borderColor: '#1e293b', background: '#0f172a' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold" style={{ color: '#f1f5f9' }}>30-Day Learning Roadmaps</h1>
          <p className="text-slate-400 mt-2">Structured paths with tracking, resources, and challenges</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Role Selection */}
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {Object.entries(roadmaps).map(([key, roadmap]) => (
            <button
              key={key}
              onClick={() => setSelectedRole(key)}
              className="py-4 px-4 rounded-lg border-2 transition font-semibold"
              style={{
                background: selectedRole === key ? `${roadmap.bgColor}` : '#1e293b',
                borderColor: selectedRole === key ? roadmap.color : '#334155',
                color: selectedRole === key ? '#f1f5f9' : '#cbd5e1'
              }}
            >
              <div className="text-sm font-bold">{roadmap.name}</div>
            </button>
          ))}
        </div>

        {/* Overall Progress */}
        <div className="mb-8 rounded-lg p-6 border" style={{ background: '#1e293b', borderColor: '#334155' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold" style={{ color: '#f1f5f9' }}>{currentRoadmap.name}</h2>
            <FiMap style={{ color: currentRoadmap.color }} size={24} />
          </div>
          <p className="text-sm mb-6" style={{ color: '#94a3b8' }}>{currentRoadmap.description}</p>

          {/* Overall Progress Bar */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold" style={{ color: '#94a3b8' }}>Overall Progress</span>
              <span className="font-bold" style={{ color: currentRoadmap.color }}>
                {Math.round((trackedProgress[selectedRole].stage1 + trackedProgress[selectedRole].stage2 + trackedProgress[selectedRole].stage3 + trackedProgress[selectedRole].stage4 + trackedProgress[selectedRole].stage5) / 5)}%
              </span>
            </div>
            <div className="w-full rounded-full h-3 overflow-hidden" style={{ background: '#334155' }}>
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${(trackedProgress[selectedRole].stage1 + trackedProgress[selectedRole].stage2 + trackedProgress[selectedRole].stage3 + trackedProgress[selectedRole].stage4 + trackedProgress[selectedRole].stage5) / 5}%`,
                  background: `linear-gradient(90deg, ${currentRoadmap.color}, ${currentRoadmap.bgColor})`
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Stages Visualization */}
        <div className="space-y-4">
          {currentRoadmap.stages.map((stage, idx) => (
            <div
              key={stage.id}
              className="rounded-lg border overflow-hidden"
              style={{ background: '#1e293b', borderColor: '#334155' }}
            >
              <button
                onClick={() => setExpandedStage(expandedStage === idx ? -1 : idx)}
                className="w-full p-6 flex items-center justify-between hover:opacity-80 transition"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg"
                    style={{ background: currentRoadmap.bgColor, color: currentRoadmap.color }}
                  >
                    {stage.id}
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-lg" style={{ color: '#f1f5f9' }}>
                      {stage.name}
                    </h3>
                    <p className="text-sm" style={{ color: '#94a3b8' }}>{stage.duration}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right mr-4">
                    <p className="text-sm font-bold" style={{ color: currentRoadmap.color }}>
                      {stage.completed}%
                    </p>
                    <div className="w-24 h-2 rounded-full overflow-hidden mt-1" style={{ background: '#334155' }}>
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${stage.completed}%`,
                          background: currentRoadmap.color
                        }}
                      ></div>
                    </div>
                  </div>

                  <FiChevronDown
                    style={{ color: '#94a3b8',transform: expandedStage === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}
                    size={20}
                  />
                </div>
              </button>

              {/* Expanded Content */}
              {expandedStage === idx && (
                <div className="border-t px-6 py-6" style={{ borderColor: '#334155' }}>
                  {/* Skills */}
                  <div className="mb-6">
                    <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#f1f5f9' }}>
                      <FiTarget size={18} style={{ color: currentRoadmap.color }} />
                      Skills to Learn
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {stage.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full text-sm font-medium"
                          style={{ background: currentRoadmap.bgColor, color: currentRoadmap.color }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Resources */}
                  <div className="mb-6">
                    <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#f1f5f9' }}>
                      <FiBook size={18} style={{ color: currentRoadmap.color }} />
                      Resources ({stage.resources.length})
                    </h4>
                    <div className="space-y-2">
                      {stage.resources.map((resource, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-lg border flex items-center justify-between"
                          style={{ background: '#0f172a', borderColor: '#334155' }}
                        >
                          <div className="flex items-center gap-3">
                            {resource.type === 'video' && <FiPlay style={{ color: '#ec4899' }} />}
                            {resource.type === 'documentation' && <FiCode style={{ color: '#0ea5e9' }} />}
                            {resource.type === 'article' && <FiBook style={{ color: '#14b8a6' }} />}
                            <div>
                              <p className="font-medium" style={{ color: '#f1f5f9' }}>{resource.title}</p>
                              <p className="text-xs" style={{ color: '#94a3b8' }}>{resource.hours} hours</p>
                            </div>
                          </div>
                          <button className="p-2 hover:opacity-80" style={{ color: currentRoadmap.color }}>
                            <FiLink size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Challenges */}
                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2" style={{ color: '#f1f5f9' }}>
                      <FiCode size={18} style={{ color: currentRoadmap.color }} />
                      Challenges ({stage.challenges.length})
                    </h4>
                    <div className="space-y-2">
                      {stage.challenges.map((challenge, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-lg flex items-center gap-3"
                          style={{ background: currentRoadmap.bgColor }}
                        >
                          <FiCheckCircle style={{ color: currentRoadmap.color }} size={20} />
                          <span style={{ color: '#f1f5f9' }}>{challenge}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    className="mt-6 w-full py-2 rounded-lg font-semibold transition"
                    style={{ background: currentRoadmap.color, color: '#f1f5f9' }}
                  >
                    Start This Stage →
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default JobRoadmaps;
