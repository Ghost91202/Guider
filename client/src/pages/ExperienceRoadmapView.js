/* @ts-nocheck */
import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiLoader, FiAlertCircle } from 'react-icons/fi';
// @ts-ignore
import '../styles/ExperienceRoadmapView.css';

// @ts-ignore
const EXPERIENCE_LEVELS = {
  beginner: { label: 'Beginner', icon: '🌱', color: '#22c55e' },
  intermediate: { label: 'Intermediate', icon: '🌿', color: '#f59e0b' },
  advanced: { label: 'Advanced', icon: '🌳', color: '#f97316' },
  expert: { label: 'Expert', icon: '🌲', color: '#ef4444' }
};

const ExperienceRoadmapView = () => {
  const { roadmapId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const experience = (searchParams.get('experience') || 'beginner');

  const [roadmap, setRoadmap] = useState(null);
  const [topics, setTopics] = useState([]);
  const [expandedTopics, setExpandedTopics] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch roadmap details
        const roadmapRes = await fetch(
          `/api/roadmaps/experience/${roadmapId || 'react-developer'}`
        );
        if (!roadmapRes.ok) throw new Error('Failed to fetch roadmap');
        const roadmapData = await roadmapRes.json();
        setRoadmap(roadmapData.roadmap);

        // Fetch topics for the selected experience level
        const topicsRes = await fetch(
          `/api/roadmaps/experience/${roadmapId || 'react-developer'}/topics?experience=${experience}`
        );
        if (!topicsRes.ok) throw new Error('Failed to fetch topics');
        const topicsData = await topicsRes.json();
        setTopics(topicsData.topics || []);
      } catch (err) {
        console.error('Error fetching roadmap:', err);
        setError(err instanceof Error ? err.message : 'Failed to load roadmap');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [roadmapId, experience]);

  const toggleTopic = (topicIndex) => {
    setExpandedTopics(prev => ({
      ...prev,
      [String(topicIndex)]: !prev[String(topicIndex)]
    }));
  };

  const getExperienceLevelDetails = () => {
    if (roadmap?.experienceLevels && experience in roadmap.experienceLevels) {
      return roadmap.experienceLevels[experience] || null;
    }
    return null;
  };

  const experienceLevelInfo = EXPERIENCE_LEVELS[experience] || EXPERIENCE_LEVELS.beginner;
  const levelDetails = getExperienceLevelDetails();

  if (loading) {
    return (
      <div className="experience-roadmap-view loading">
        <FiLoader className="spinner" />
        <p>Loading roadmap...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="experience-roadmap-view error">
        <div className="error-container">
          <FiAlertCircle className="error-icon" />
          <h2>Unable to Load Roadmap</h2>
          <p>{error}</p>
          <button onClick={() => navigate(-1)} className="back-btn">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!roadmap) {
    return (
      <div className="experience-roadmap-view error">
        <div className="error-container">
          <p>Roadmap not found</p>
          <button onClick={() => navigate(-1)} className="back-btn">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="experience-roadmap-view">
      {/* Header */}
      <div className="view-header">
        <button
          className="back-button"
          onClick={() => navigate(-1)}
          title="Go back"
        >
          <FiArrowLeft />
        </button>
        <div className="header-info">
          <h1>{roadmap?.jobRole || 'Career Roadmap'}</h1>
          <p>{roadmap?.description || 'Build your career path'}</p>
        </div>
      </div>

      {/* Experience Level Info */}
      <div className="level-info-section">
        <div
          className="level-badge"
          style={{ backgroundColor: experienceLevelInfo.color }}
        >
          <span className="level-icon">{experienceLevelInfo.icon}</span>
          <span className="level-label">{experienceLevelInfo.label} Level</span>
        </div>

        {levelDetails && (
          <div className="level-details">
            {levelDetails?.duration && (
              <div className="detail-item">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">{levelDetails.duration} weeks</span>
              </div>
            )}
            {levelDetails?.focusAreas && levelDetails.focusAreas.length > 0 && (
              <div className="detail-item">
                <span className="detail-label">Focus Areas:</span>
                <div className="focus-list">
                  {levelDetails.focusAreas.map((area, idx) => (
                    <span key={idx} className="focus-tag">{String(area)}</span>
                  ))}
                </div>
              </div>
            )}
            {levelDetails?.prevalentSkills && levelDetails.prevalentSkills.length > 0 && (
              <div className="detail-item">
                <span className="detail-label">Key Skills:</span>
                <div className="skills-list">
                  {levelDetails.prevalentSkills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{String(skill)}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Topics */}
      <div className="topics-section">
        <h2 className="topics-title">
          Learning Path ({topics.length} topics)
        </h2>

        {topics.length === 0 ? (
          <div className="no-topics">
            <p>No topics available for this experience level yet.</p>
          </div>
        ) : (
          <div className="topics-list">
            {topics.map((topic, index) => (
              <div key={index} className="topic-item">
                <button
                  className="topic-header"
                  onClick={() => toggleTopic(index)}
                >
                  <div className="topic-number">{index + 1}</div>
                  <div className="topic-main">
                    <h3>{topic.topicName || 'Untitled Topic'}</h3>
                    <p>{topic.description || ''}</p>
                  </div>
                  <span className="expand-icon">
                    {expandedTopics[String(index)] ? '−' : '+'}
                  </span>
                </button>

                {expandedTopics[String(index)] && (
                  <div className="topic-content">
                    {topic.resources && topic.resources.length > 0 && (
                      <div className="content-section">
                        <h4>Resources ({topic.resources.length})</h4>
                        <ul>
                          {topic.resources.map((resource, ridx) => (
                            <li key={ridx}>
                              {typeof resource === 'string' ? (
                                resource
                              ) : (
                                <>
                                  <strong>{String(resource?.title || 'Resource')}</strong>
                                  {resource?.type && ` - ${String(resource.type)}`}
                                  {resource?.url && (
                                    <a href={String(resource.url)} target="_blank" rel="noopener noreferrer">
                                      {' '}(Link)
                                    </a>
                                  )}
                                </>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {topic.interviewQuestions && topic.interviewQuestions.length > 0 && (
                      <div className="content-section">
                        <h4>Interview Questions ({topic.interviewQuestions.length})</h4>
                        <ul>
                          {topic.interviewQuestions.map((question, qidx) => (
                            <li key={qidx}>
                              <strong>{String(question?.question || 'Question')}</strong>
                              {question?.frequency && <span className="frequency-badge">{String(question.frequency)}</span>}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {topic.skills && topic.skills.length > 0 && (
                      <div className="content-section">
                        <h4>Key Topics</h4>
                        <div className="skills-grid">
                          {topic.skills.map((skill, sidx) => (
                            <span key={sidx} className="skill-pill">{String(skill)}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {!topic.resources && !topic.interviewQuestions && !topic.skills && (
                      <p className="no-content">No additional content available for this topic yet.</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="view-footer">
        <p>Ready to start? Practice and perfect these topics!</p>
      </div>
    </div>
  );
};

export default ExperienceRoadmapView;
