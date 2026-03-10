import React, { useMemo } from 'react';
import './UserProgress.css';

const UserProgress = ({ userProgress }) => {
  if (!userProgress) {
    return <div className="loading">Loading progress...</div>;
  }

  const stats = {
    totalProblems: userProgress.totalProblems,
    problemsSolved: userProgress.problemsSolved,
    solveRate: userProgress.totalProblems > 0
      ? Math.round((userProgress.problemsSolved / userProgress.totalProblems) * 100)
      : 0,
    totalAttempts: userProgress.totalAttempts,
    successRate: userProgress.successRate,
    streak: userProgress.streak?.current || 0,
    longestStreak: userProgress.streak?.longest || 0,
    points: userProgress.totalPoints,
    languages: userProgress.languageProficiency || []
  };

  const difficultyStats = [
    { name: 'Easy', ...userProgress.easyProblems, color: '#10b981' },
    { name: 'Medium', ...userProgress.mediumProblems, color: '#f59e0b' },
    { name: 'Hard', ...userProgress.hardProblems, color: '#ef4444' }
  ];

  return (
    <div className="user-progress">
      {/* Main Stats */}
      <div className="progress-header">
        <h2>Your Progress</h2>
        <p>Keep practicing and improve your skills!</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <span className="stat-label">Problems Solved</span>
            <span className="stat-value">{stats.problemsSolved}</span>
            <span className="stat-subtext">{stats.solveRate}% completion</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <span className="stat-label">Success Rate</span>
            <span className="stat-value">{stats.successRate}%</span>
            <span className="stat-subtext">{stats.totalAttempts} attempts</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔥</div>
          <div className="stat-content">
            <span className="stat-label">Current Streak</span>
            <span className="stat-value">{stats.streak}</span>
            <span className="stat-subtext">Longest: {stats.longestStreak}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-content">
            <span className="stat-label">Total Points</span>
            <span className="stat-value">{stats.points}</span>
            <span className="stat-subtext">Keep grinding!</span>
          </div>
        </div>
      </div>

      {/* Difficulty Breakdown */}
      <div className="difficulty-section">
        <h3>Problems by Difficulty</h3>
        <div className="difficulty-grid">
          {difficultyStats.map((diff, idx) => (
            <div key={idx} className="difficulty-card">
              <div className="difficulty-header" style={{ borderLeftColor: diff.color }}>
                <h4>{diff.name}</h4>
                <span className={`badge ${diff.name.toLowerCase()}`}>{diff.solved}/{diff.total}</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${diff.total > 0 ? (diff.solved / diff.total) * 100 : 0}%`,
                    backgroundColor: diff.color
                  }}
                />
              </div>
              <div className="difficulty-stats">
                <span>Solved: {diff.solved}</span>
                <span>Attempted: {diff.attempted}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Language Proficiency */}
      {stats.languages.length > 0 && (
        <div className="languages-section">
          <h3>Language Proficiency</h3>
          <div className="languages-grid">
            {stats.languages.map((lang, idx) => (
              <div key={idx} className="language-card">
                <span className="language-name">{lang.language}</span>
                <div className="progress-circle">
                  <svg viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="8"
                      strokeDasharray={`${(lang.problemsSolved / 10) * 283} 283`}
                      transform="rotate(-90 50 50)"
                    />
                    <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="bold">
                      {lang.problemsSolved}
                    </text>
                  </svg>
                </div>
                <span className="lang-solved">{lang.problemsSolved} solved</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Progress */}
      {userProgress.categoryProgress && userProgress.categoryProgress.length > 0 && (
        <div className="categories-section">
          <h3>Category Progress</h3>
          <div className="categories-list">
            {userProgress.categoryProgress.map((cat, idx) => (
              <div key={idx} className="category-item">
                <span className="category-name">{cat.category}</span>
                <div className="progress-bar-horizontal">
                  <div
                    className="progress-fill"
                    style={{ width: `${cat.total > 0 ? (cat.solved / cat.total) * 100 : 0}%` }}
                  />
                </div>
                <span className="progress-text">{cat.solved}/{cat.total}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skill Heatmap */}
      {userProgress.skillHeatmap && userProgress.skillHeatmap.length > 0 && (
        <div className="heatmap-section">
          <h3>Skill Heatmap</h3>
          <div className="heatmap-grid">
            {userProgress.skillHeatmap.map((skill, idx) => (
              <div
                key={idx}
                className="heatmap-cell"
                style={{
                  backgroundColor: `rgba(59, 130, 246, ${skill.level / 100})`
                }}
                title={`${skill.skill}: ${skill.level}%`}
              >
                <span className="skill-label">{skill.skill}</span>
                <span className="skill-level">{skill.level}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProgress;
