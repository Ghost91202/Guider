import React, { useState } from 'react';
import { FiChevronDown, FiChevronRight, FiClock, FiBook, FiAward } from 'react-icons/fi';
import '../styles/ExperienceRoadmap.css';

const DEFAULT_TOPICS = [
  {
    topicId: 'fundamentals',
    topicName: 'JavaScript Fundamentals',
    description: 'Master the core concepts of JavaScript programming',
    estimatedDays: 14,
    resources: [
      { id: 1, title: 'JS Basics on MDN', difficulty: 'beginner', duration: 10 },
      { id: 2, title: 'JavaScript.info', difficulty: 'intermediate', duration: 20 },
      { id: 3, title: 'Advanced JS Patterns', difficulty: 'advanced', duration: 30 }
    ],
    interviewQuestions: [
      { question: 'What is hoisting in JavaScript?', answer: 'Hoisting is JavaScript\'s behavior of moving declarations to the top', frequency: 'common' }
    ]
  },
  {
    topicId: 'dom',
    topicName: 'DOM Manipulation',
    description: 'Learn to interact with HTML and CSS through JavaScript',
    estimatedDays: 10,
    resources: [
      { id: 4, title: 'DOM API Basics', difficulty: 'beginner', duration: 8 },
      { id: 5, title: 'Advanced DOM Techniques', difficulty: 'advanced', duration: 15 }
    ],
    interviewQuestions: [
      { question: 'What is event delegation?', answer: 'Event delegation is a technique where a single event listener handles events for multiple elements', frequency: 'common' }
    ]
  },
  {
    topicId: 'async',
    topicName: 'Asynchronous JavaScript',
    description: 'Master callbacks, promises, and async/await',
    estimatedDays: 12,
    resources: [
      { id: 6, title: 'Callbacks and Promises', difficulty: 'intermediate', duration: 12 },
      { id: 7, title: 'Async/Await Mastery', difficulty: 'advanced', duration: 20 }
    ],
    interviewQuestions: [
      { question: 'What is the difference between promises and async/await?', answer: 'Async/await is syntactic sugar over promises that makes code more readable', frequency: 'common' }
    ]
  },
  {
    topicId: 'react',
    topicName: 'React Framework',
    description: 'Build interactive UIs with React',
    estimatedDays: 21,
    resources: [
      { id: 8, title: 'React Official Docs', difficulty: 'intermediate', duration: 20 },
      { id: 9, title: 'Advanced React Patterns', difficulty: 'advanced', duration: 30 }
    ],
    interviewQuestions: [
      { question: 'What is the virtual DOM?', answer: 'The virtual DOM is an abstraction of the real DOM that helps React optimize updates', frequency: 'common' }
    ]
  }
];

const EXPERIENCE_LEVELS = {
  beginner: {
    title: 'Beginner (0-1 year)',
    emoji: '🌱',
    color: '#90EE90',
    darkColor: '#4CAF50',
    description: 'Start your journey with fundamentals and core concepts'
  },
  intermediate: {
    title: 'Intermediate (1-3 years)',
    emoji: '🌿',
    color: '#FFD700',
    darkColor: '#FFC107',
    description: 'Build advanced skills and tackle real-world projects'
  },
  advanced: {
    title: 'Advanced (3-5 years)',
    emoji: '🌳',
    color: '#FF8C00',
    darkColor: '#FF7722',
    description: 'Master complex patterns and optimization techniques'
  },
  expert: {
    title: 'Expert (5+ years)',
    emoji: '🌲',
    color: '#FF4500',
    darkColor: '#E63900',
    description: 'Lead architecture decisions and mentor junior developers'
  }
};

function ExperienceRoadmap({ roadmap, topics = DEFAULT_TOPICS }) {
  const [selectedExperience, setSelectedExperience] = useState('beginner');
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [expandedResource, setExpandedResource] = useState(null);

  const experienceData = EXPERIENCE_LEVELS[selectedExperience];
  const topicsData = topics || DEFAULT_TOPICS;

  // Calculate total learning hours for experience level
  const calculateTotalHours = () => {
    return topicsData.reduce((total, topic) => {
      return total + (topic.resources?.reduce((sum, r) => sum + (r.duration || 0), 0) || 0);
    }, 0);
  };

  // Get filtered resources based on experience level
  const getResourcesForExperience = (topic) => {
    if (!topic.resources) return [];

    return topic.resources.filter(resource => {
      if (selectedExperience === 'beginner') {
        return resource.difficulty === 'beginner' || resource.difficulty === 'intermediate';
      } else if (selectedExperience === 'intermediate') {
        return resource.difficulty !== 'expert';
      } else if (selectedExperience === 'advanced') {
        return resource.difficulty !== 'beginner';
      }
      return true;
    });
  };

  const toggleTopic = (topicId) => {
    setExpandedTopic(expandedTopic === topicId ? null : topicId);
  };

  return (
    <div className="experience-roadmap">
      {/* Experience Level Cards */}
      <div className="experience-level-selector">
        <div className="selector-header">
          <h2>Choose Your Experience Level</h2>
          <p>Get a personalized roadmap tailored to your experience</p>
        </div>

        <div className="experience-cards-grid">
          {Object.entries(EXPERIENCE_LEVELS).map(([key, level]) => (
            <div
              key={key}
              className={`experience-card ${selectedExperience === key ? 'active' : ''}`}
              onClick={() => setSelectedExperience(key)}
              style={{
                borderColor: selectedExperience === key ? level.darkColor : '#e0e0e0',
                background: selectedExperience === key ? `${level.color}20` : 'white'
              }}
            >
              <div className="card-emoji">{level.emoji}</div>
              <h3>{level.title}</h3>
              <p>{level.description}</p>
              {selectedExperience === key && (
                <div className="active-indicator">✓ Selected</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Experience Level Details */}
      <div className="experience-level-details">
        <div className="details-header" style={{ borderLeftColor: experienceData.darkColor }}>
          <div className="header-content">
            <h2>{experienceData.title}</h2>
            <p>{experienceData.description}</p>
          </div>
          <div className="learning-metrics">
            <div className="metric">
              <FiClock />
              <span>{calculateTotalHours()} hours of learning</span>
            </div>
            <div className="metric">
              <FiBook />
              <span>{topicsData.length} topics</span>
            </div>
            <div className="metric">
              <FiAward />
              <span>{topicsData.filter(t => t.interviewQuestions?.length > 0).length} interview topics</span>
            </div>
          </div>
        </div>

        {/* Topics List */}
        <div className="topics-list">
          {topicsData.map((topic) => {
            const resources = getResourcesForExperience(topic);
            const isExpanded = expandedTopic === topic.topicId;

            return (
              <div key={topic.topicId} className="topic-item">
                <div
                  className="topic-header"
                  onClick={() => toggleTopic(topic.topicId)}
                  style={{ background: `${experienceData.color}15` }}
                >
                  <div className="topic-info">
                    <div className="expand-icon">
                      {isExpanded ? <FiChevronDown /> : <FiChevronRight />}
                    </div>
                    <div className="topic-details">
                      <h3>{topic.topicName}</h3>
                      <p className="topic-desc">{topic.description}</p>
                    </div>
                  </div>
                  <div className="topic-stats">
                    <span className="resource-badge">{resources.length} resources</span>
                    <span className="days-badge">{topic.estimatedDays}d</span>
                  </div>
                </div>

                {isExpanded && (
                  <div className="topic-content">
                    {/* Skills */}
                    <div className="subsection">
                      <h4>Key Skills</h4>
                      <div className="skills-grid">
                        {topic.skills?.map(skill => (
                          <span key={skill} className="skill-chip">{skill}</span>
                        ))}
                      </div>
                    </div>

                    {/* Resources for this experience level */}
                    <div className="subsection">
                      <h4>Recommended Resources</h4>
                      {resources.length > 0 ? (
                        <div className="resources-grid">
                          {resources.map((resource, idx) => (
                            <div
                              key={idx}
                              className="resource-card"
                              style={{
                                borderTopColor: experienceData.darkColor
                              }}
                            >
                              <div className="resource-type-badge" style={{ background: experienceData.color }}>
                                {resource.type}
                              </div>
                              <h5>{resource.title}</h5>
                              <p className="resource-provider">{resource.provider}</p>
                              <div className="resource-meta">
                                <span className="duration">{resource.duration}h</span>
                                <span
                                  className="difficulty"
                                  style={{
                                    background:
                                      resource.difficulty === 'beginner' ? '#4CAF50' :
                                      resource.difficulty === 'intermediate' ? '#FFC107' :
                                      '#FF6F00'
                                  }}
                                >
                                  {resource.difficulty}
                                </span>
                              </div>
                              <a href={resource.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                                Learn More →
                              </a>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="no-resources">No resources available for your experience level</p>
                      )}
                    </div>

                    {/* Interview Questions */}
                    {topic.interviewQuestions && topic.interviewQuestions.length > 0 && (
                      <div className="subsection">
                        <h4>Interview Questions</h4>
                        <div className="questions-grid">
                          {topic.interviewQuestions.map((q, idx) => (
                            <details
                              key={idx}
                              className="question-accordion"
                              style={{ borderLeftColor: experienceData.darkColor }}
                            >
                              <summary className="question-title">
                                <span>{q.question}</span>
                                <span
                                  className="frequency-badge"
                                  style={{
                                    background:
                                      q.frequency === 'common' ? '#4CAF50' :
                                      q.frequency === 'medium' ? '#FFC107' :
                                      '#999'
                                  }}
                                >
                                  {q.frequency}
                                </span>
                              </summary>
                              <div className="question-answer">{q.answer}</div>
                            </details>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ExperienceRoadmap;
