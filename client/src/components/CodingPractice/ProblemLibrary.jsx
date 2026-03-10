import React, { useState } from 'react';
import axios from 'axios';
import './ProblemLibrary.css';

const ProblemLibrary = ({ problems, loading, filters, setFilters, onProblemSelect }) => {
  const [sortBy, setSortBy] = useState('popularity');
  const [selectedProblems, setSelectedProblems] = useState(new Set());

  const difficulties = ['Easy', 'Medium', 'Hard'];
  const categories = [
    'Arrays', 'Strings', 'Graphs', 'Trees', 'Dynamic Programming',
    'Recursion', 'Greedy', 'Hash Tables', 'Linked Lists', 'Stacks & Queues'
  ];

  const handleFilterChange = (type, value) => {
    setFilters( prev => ({
      ...prev,
      [type]: prev[type] === value ? '' : value
    }));
  };

  const handleSearchChange = (e) => {
    setFilters(prev => ({
      ...prev,
      search: e.target.value
    }));
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'Hard': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="problem-library">
      {/* Filters */}
      <div className="library-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search problems..."
            value={filters.search}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <h3>Difficulty</h3>
          <div className="filter-options">
            {difficulties.map(difficulty => (
              <button
                key={difficulty}
                className={`filter-btn ${filters.difficulty === difficulty ? 'active' : ''}`}
                onClick={() => handleFilterChange('difficulty', difficulty)}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <h3>Category</h3>
          <div className="filter-options">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${filters.category === category ? 'active' : ''}`}
                onClick={() => handleFilterChange('category', category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="sort-options">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="popularity">Popularity</option>
            <option value="difficulty">Difficulty</option>
            <option value="acceptance">Acceptance Rate</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {/* Problems List */}
      <div className="problems-list">
        <div className="library-header">
          <h2>Problems ({problems.length})</h2>
      </div>

        {loading ? (
          <div className="loading">Loading problems...</div>
        ) : problems.length === 0 ? (
          <div className="no-problems">No problems found</div>
        ) : (
          <div className="problems-grid">
            {problems.map(problem => (
              <div
                key={problem._id}
                className="problem-card"
                onClick={() => onProblemSelect(problem)}
              >
                <div className="problem-header">
                  <h3>{problem.title}</h3>
                  <div
                    className="difficulty-badge"
                    style={{ backgroundColor: getDifficultyColor(problem.difficulty) }}
                  >
                    {problem.difficulty}
                  </div>
                </div>

                <div className="problem-meta">
                  <span className="category">📁 {problem.category}</span>
                  <span className="acceptance">
                    ✅ {problem.statistics?.acceptanceRate || 0}%
                  </span>
                </div>

                <div className="problem-stats">
                  <div className="stat">
                    <span className="label">Submissions</span>
                    <span className="value">{problem.statistics?.totalSubmissions || 0}</span>
                  </div>
                  <div className="stat">
                    <span className="label">Accepted</span>
                    <span className="value">{problem.statistics?.totalAccepted || 0}</span>
                  </div>
                </div>

                <button className="solve-btn">Solve Problem →</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemLibrary;
