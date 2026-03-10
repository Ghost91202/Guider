import React from 'react';
import { useNavigate } from 'react-router-dom';
import JobRoadmaps from './JobRoadmaps';
import { FiArrowRight, FiZap, FiBook } from 'react-icons/fi';
import '../styles/JobRoadmapsIntegration.css';

function JobRoadmapsWithExperienceIntegration() {
  const navigate = useNavigate();

  const handleExperienceRoadmaps = () => {
    navigate('/learning-dashboard/experience-roadmaps');
  };

  return (
    <div className="job-roadmaps-integration">
      {/* Experience Roadmaps CTA Section */}
      <div className="experience-roadmaps-section">
        <div className="experience-cta-container">
          <div className="experience-cta-content">
            <div className="cta-icon">
              <FiZap />
            </div>
            <div className="cta-text">
              <h2>Experience-Level Roadmaps</h2>
              <p>
                Explore tailored learning paths designed for different skill levels.
                Start from beginner and progress through intermediate, advanced, and expert levels.
              </p>
            </div>
            <button
              className="explore-btn"
              onClick={handleExperienceRoadmaps}
            >
              <FiBook className="btn-icon" />
              Explore Roadmaps
              <FiArrowRight className="btn-arrow" />
            </button>
          </div>
          <div className="cta-visual">
            <div className="level-indicators">
              <div className="level-dot beginner">🌱</div>
              <div className="level-dot intermediate">🌿</div>
              <div className="level-dot advanced">🌳</div>
              <div className="level-dot expert">🌲</div>
            </div>
          </div>
        </div>
      </div>

      {/* Original Job Roadmaps */}
      <div className="original-roadmaps">
        <JobRoadmaps />
      </div>
    </div>
  );
}

export default JobRoadmapsWithExperienceIntegration;
