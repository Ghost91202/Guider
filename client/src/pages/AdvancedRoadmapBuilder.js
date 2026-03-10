import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiSave,
  FiX,
  FiDownload,
  FiShare2,
  FiZap,
  FiMap,
  FiList,
  FiClock,
  FiChevronLeft,
  FiGitBranch,
  FiFileJson,
  FiBookOpen,
  FiAward,
  FiTrendingUp,
  FiFilter,
  FiMenu,
  FiSearch,
} from 'react-icons/fi';
import '../styles/AdvancedRoadmapBuilder.css';

const EXPERIENCE_LEVELS = ['beginner', 'intermediate', 'advanced', 'expert'];
const DIFFICULTY_COLORS = {
  beginner: '#90EE90',
  intermediate: '#FFD700',
  advanced: '#FF8C00',
  expert: '#FF4500'
};

function AdvancedRoadmapBuilder() {
  const navigate = useNavigate();
  const { roadmapId } = useParams();

  // Experience and topic filtering
  const [selectedExperience, setSelectedExperience] = useState('beginner');
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Roadmap data
  const [roadmap, setRoadmap] = useState(null);
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // UI state
  const [activeView, setActiveView] = useState('timeline');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showResourcesModal, setShowResourcesModal] = useState(false);
  const [showInterviewQestions, setShowInterviewQestions] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showDetailedView, setShowDetailedView] = useState(false);

  // Resource details
  const [resourcesForExperience, setResourcesForExperience] = useState([]);
  const [interviewQuestionsForTopic, setInterviewQuestionsForTopic] = useState([]);

  useEffect(() => {
    loadRoadmapData();
  }, [roadmapId, selectedExperience]);

  const loadRoadmapData = async () => {
    try {
      setLoading(true);

      // Use react-developer as default roadmap ID
      const id = roadmapId || 'react-developer';

      // Fetch the roadmap
      const roadmapRes = await fetch(`/api/roadmaps/experience/${id}`);
      if (!roadmapRes.ok) {
        throw new Error('Failed to load roadmap');
      }
      const roadmapData = await roadmapRes.json();
      setRoadmap(roadmapData.roadmap);

      // Fetch topics for selected experience level
      const topicsRes = await fetch(`/api/roadmaps/experience/${id}/topics?experience=${selectedExperience}`);
      if (!topicsRes.ok) {
        throw new Error('Failed to load topics');
      }
      const topicsData = await topicsRes.json();
      setTopics(topicsData.topics || []);

    } catch (error) {
      console.error('Error loading roadmap:', error);
      alert('Error loading roadmap. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setResourcesForExperience(
      topic.resources?.filter(r =>
        selectedExperience === 'beginner' ? r.difficulty !== 'advanced' :
        selectedExperience === 'intermediate' ? r.difficulty !== 'expert' :
        selectedExperience === 'advanced' ? r.difficulty !== 'beginner' :
        true
      ) || []
    );
    setInterviewQuestionsForTopic(topic.interviewQuestions || []);
    setShowDetailedView(true);
  };

  const toggleTopic = (topicId) => {
    setSelectedTopics(prev =>
      prev.includes(topicId)
        ? prev.filter(t => t !== topicId)
        : [...prev, topicId]
    );
  };

  const filteredTopics = topics.filter(topic =>
    topic.topicName.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (selectedTopics.length === 0 || selectedTopics.includes(topic.topicId))
  );

  if (loading) {
    return (
      <div className="advanced-roadmap-container loading">
        <div className="loading-spinner">
          <p>Loading advanced roadmap...</p>
        </div>
      </div>
    );
  }

  const currentExperienceLevel = roadmap?.experienceLevels[selectedExperience];

  return (
    <div className="advanced-roadmap-container">
      {/* Header */}
      <header className="roadmap-header advanced">
        <div className="header-content">
          <button className="back-btn" onClick={() => navigate('/learning-dashboard')}>
            <FiChevronLeft /> Back
          </button>
          <div>
            <h1>{roadmap?.jobRole}</h1>
            <p className="header-subtitle">{roadmap?.description}</p>
          </div>
        </div>

        <div className="header-actions">
          <button className="action-btn" onClick={() => setShowFilterPanel(!showFilterPanel)}>
            <FiFilter /> Filters
          </button>
          <button className="action-btn" onClick={() => setShowResourcesModal(true)}>
            <FiBookOpen /> Resources
          </button>
          <button className="action-btn" onClick={() => setShowInterviewQestions(true)}>
            <FiAward /> Interview Prep
          </button>
        </div>
      </header>

      {/* Experience Level Selector */}
      <div className="experience-selector">
        <h3>Select Your Experience Level</h3>
        <div className="experience-buttons">
          {EXPERIENCE_LEVELS.map(level => (
            <button
              key={level}
              className={`experience-btn ${selectedExperience === level ? 'active' : ''}`}
              onClick={() => setSelectedExperience(level)}
              style={{
                borderColor: selectedExperience === level ? DIFFICULTY_COLORS[level] : '#ccc'
              }}
            >
              <span className="level-name">{level.charAt(0).toUpperCase() + level.slice(1)}</span>
              {currentExperienceLevel && (
                <span className="level-duration">{currentExperienceLevel.duration} weeks</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Experience Level Details */}
      {currentExperienceLevel && (
        <div className="experience-details">
          <div className="details-card">
            <h2>{currentExperienceLevel.title}</h2>
            <p>{currentExperienceLevel.description}</p>

            <div className="focus-areas">
              <h4>Focus Areas</h4>
              <div className="area-tags">
                {currentExperienceLevel.focusAreas?.map(area => (
                  <span key={area} className="area-tag">{area}</span>
                ))}
              </div>
            </div>

            <div className="skills">
              <h4>Key Skills</h4>
              <div className="skill-tags">
                {currentExperienceLevel.prevalentSkills?.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter Panel */}
      {showFilterPanel && (
        <div className="filter-panel">
          <div className="filter-header">
            <h3>Filter Topics</h3>
            <button className="close-btn" onClick={() => setShowFilterPanel(false)}>
              <FiX />
            </button>
          </div>

          <div className="search-box">
            <FiSearch />
            <input
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="topic-filters">
            {topics.map(topic => (
              <label key={topic.topicId} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={selectedTopics.includes(topic.topicId)}
                  onChange={() => toggleTopic(topic.topicId)}
                />
                <span className="checkmark"></span>
                <span className="label-text">{topic.topicName}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Topics Grid */}
      <div className="topics-section">
        <h2>Learning Topics</h2>
        <div className="topics-grid">
          {filteredTopics.map(topic => (
            <div
              key={topic.topicId}
              className="topic-card"
              onClick={() => handleTopicSelect(topic)}
            >
              <div className="topic-header">
                <h3>{topic.topicName}</h3>
                <span className="duration">
                  <FiClock /> {topic.estimatedDays} days
                </span>
              </div>

              <p className="topic-description">{topic.description}</p>

              <div className="topic-skills">
                {topic.skills?.map(skill => (
                  <span key={skill} className="skill-badge">{skill}</span>
                ))}
              </div>

              <div className="topic-resources">
                <span className="resource-count">
                  {topic.resources?.length || 0} resources
                </span>
                <span className="question-count">
                  {topic.interviewQuestions?.length || 0} interview questions
                </span>
              </div>

              <button className="explore-btn">
                Explore <FiChevronRight />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Topic View Modal */}
      {showDetailedView && selectedTopic && (
        <div className="modal-overlay" onClick={() => setShowDetailedView(false)}>
          <div className="modal-content detailed-topic" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedTopic.topicName}</h2>
              <button className="close-btn" onClick={() => setShowDetailedView(false)}>
                <FiX />
              </button>
            </div>

            {/* Resources for Experience Level */}
            <div className="resources-section">
              <h3>Recommended Resources</h3>
              <div className="resources-list">
                {resourcesForExperience.length > 0 ? (
                  resourcesForExperience.map((resource, idx) => (
                    <div key={idx} className="resource-item">
                      <div className="resource-header">
                        <h4>{resource.title}</h4>
                        <span
                          className="difficulty-badge"
                          style={{ backgroundColor: DIFFICULTY_COLORS[resource.difficulty] }}
                        >
                          {resource.difficulty}
                        </span>
                      </div>
                      <p>{resource.provider} • {resource.duration}h</p>
                      <a href={resource.url} target="_blank" rel="noopener noreferrer" className="resource-link">
                        View Resource →
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="no-resources">No resources available for this experience level</p>
                )}
              </div>
            </div>

            {/* Interview Questions */}
            <div className="interview-section">
              <h3>Interview Questions</h3>
              <div className="questions-list">
                {interviewQuestionsForTopic.length > 0 ? (
                  interviewQuestionsForTopic.map((q, idx) => (
                    <details key={idx} className="question-item">
                      <summary className="question-summary">
                        <span className="question-text">{q.question}</span>
                        <span
                          className="frequency-badge"
                          style={{
                            backgroundColor: q.frequency === 'common' ? '#4CAF50' : '#FFC107'
                          }}
                        >
                          {q.frequency}
                        </span>
                      </summary>
                      <div className="question-answer">
                        <p>{q.answer}</p>
                      </div>
                    </details>
                  ))
                ) : (
                  <p>No interview questions available</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resources Modal */}
      {showResourcesModal && (
        <div className="modal-overlay" onClick={() => setShowResourcesModal(false)}>
          <div className="modal-content resources-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Experience-Wise Resources</h2>
              <button className="close-btn" onClick={() => setShowResourcesModal(false)}>
                <FiX />
              </button>
            </div>

            <div className="experience-resources">
              {EXPERIENCE_LEVELS.map(exp => (
                <div key={exp} className="exp-resources">
                  <h3>{exp.charAt(0).toUpperCase() + exp.slice(1)} Resources</h3>
                  <div className="resources-list">
                    {/* Sample resources - replace with actual data */}
                    <div className="resource-item">
                      <h4>Curated Learning Path</h4>
                      <p>Specifically designed for {exp} developers</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdvancedRoadmapBuilder;
