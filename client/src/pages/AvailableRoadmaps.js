import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBook, FiArrowRight, FiLoader, FiAlertCircle, FiZap } from 'react-icons/fi';
import '../styles/AvailableRoadmaps.css';

const EXPERIENCE_ICONS = {
  beginner: '🌱',
  intermediate: '🌿',
  advanced: '🌳',
  expert: '🌲'
};

function AvailableRoadmaps() {
  const navigate = useNavigate();
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedExperience, setSelectedExperience] = useState('beginner');

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/roadmaps/experience/all');
      if (!response.ok) throw new Error('Failed to fetch roadmaps');
      const data = await response.json();
      setRoadmaps(data.roadmaps || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching roadmaps:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getExperienceLevel = (roadmap) => {
    if (!roadmap.experienceLevels || !roadmap.experienceLevels[selectedExperience]) {
      return null;
    }
    return roadmap.experienceLevels[selectedExperience];
  };

  const startRoadmap = (roadmapId) => {
    navigate(`/learning-dashboard/experience-roadmaps/${roadmapId}?experience=${selectedExperience}`);
  };

  if (loading) {
    return (
      <div className="available-roadmaps-container loading">
        <div className="loading-state">
          <FiLoader className="spinner" />
          <p>Loading roadmaps...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="available-roadmaps-container">
      {/* Header */}
      <div className="roadmaps-header">
        <div className="header-content">
          <h1>
            <FiBook className="header-icon" />
            Available Career Roadmaps
          </h1>
          <p>Choose your experience level and start learning</p>
        </div>
      </div>

      {/* Experience Level Selector */}
      <div className="experience-selector-section">
        <h2>Select Your Experience Level</h2>
        <div className="experience-buttons">
          {Object.entries(EXPERIENCE_ICONS).map(([level, icon]) => (
            <button
              key={level}
              className={`experience-btn ${selectedExperience === level ? 'active' : ''}`}
              onClick={() => setSelectedExperience(level)}
            >
              <span className="icon">{icon}</span>
              <span className="label">
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="error-state">
          <FiAlertCircle className="error-icon" />
          <p>Error loading roadmaps: {error}</p>
          <button className="retry-btn" onClick={fetchRoadmaps}>
            Try Again
          </button>
        </div>
      )}

      {/* Roadmaps Grid */}
      {!error && roadmaps && roadmaps.length > 0 ? (
        <div className="roadmaps-grid">
          {roadmaps.map((roadmap) => {
            const expLevel = getExperienceLevel(roadmap);
            if (!expLevel) return null;

            return (
              <div key={roadmap._id} className="roadmap-card">
                {/* Card Header */}
                <div className="card-header">
                  <div className="header-info">
                    <h3>{roadmap.jobRole || 'Untitled Roadmap'}</h3>
                    <p className="card-description">
                      {roadmap.description || 'Career development roadmap'}
                    </p>
                  </div>
                  <div className={`experience-badge ${selectedExperience}`}>
                    {EXPERIENCE_ICONS[selectedExperience]} {selectedExperience}
                  </div>
                </div>

                {/* Experience Level Details */}
                <div className="experience-details">
                  <div className="detail-row">
                    <span className="label">Level:</span>
                    <span className="value">{expLevel.title}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Duration:</span>
                    <span className="value">{expLevel.duration} weeks</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Topics:</span>
                    <span className="value">{roadmap.topics?.length || 0} topics</span>
                  </div>
                </div>

                {/* Focus Areas */}
                {expLevel.focusAreas && expLevel.focusAreas.length > 0 && (
                  <div className="focus-areas">
                    <h4>Focus Areas</h4>
                    <div className="focus-tags">
                      {expLevel.focusAreas.map((area, idx) => (
                        <span key={idx} className="tag">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Skills */}
                {expLevel.prevalentSkills && expLevel.prevalentSkills.length > 0 && (
                  <div className="key-skills">
                    <h4>Key Skills</h4>
                    <div className="skill-tags">
                      {expLevel.prevalentSkills.slice(0, 5).map((skill, idx) => (
                        <span key={idx} className="skill">
                          <FiZap className="skill-icon" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <button
                  className="start-btn"
                  onClick={() => startRoadmap(roadmap._id)}
                >
                  Start Learning
                  <FiArrowRight className="btn-icon" />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        !error && (
          <div className="empty-state">
            <FiBook className="empty-icon" />
            <h3>No roadmaps available</h3>
            <p>Check back soon for more career roadmaps</p>
            <button className="refresh-btn" onClick={fetchRoadmaps}>
              Refresh
            </button>
          </div>
        )
      )}
    </div>
  );
}

export default AvailableRoadmaps;
