import React, { useState } from 'react';
import { FiCalendar, FiFilter, FiChevronDown, FiCheck, FiPlay, FiAward } from 'react-icons/fi';
import '../styles/RoadmapVisualizations.css';

// Timeline View
export function TimelineView({ nodes, progress }) {
  return (
    <div className="timeline-view">
      <div className="timeline-header">
        <h3>Learning Timeline</h3>
        <span className="timeline-info">{nodes.length} stages</span>
      </div>

      <div className="timeline-container">
        {nodes.map((node, idx) => {
          const nodeProgress = progress?.[node.nodeId] || { status: 'not_started', progress: 0 };
          const isCompleted = nodeProgress.status === 'completed';
          const isInProgress = nodeProgress.status === 'in_progress';

          return (
            <div key={node.nodeId} className={`timeline-item ${nodeProgress.status}`}>
              {/* Timeline marker */}
              <div className="timeline-marker">
                {isCompleted ? (
                  <FiCheck className="marker-icon completed" />
                ) : isInProgress ? (
                  <FiPlay className="marker-icon in-progress" />
                ) : (
                  <div className="marker-circle" />
                )}
              </div>

              {/* Timeline content */}
              <div className="timeline-content">
                <div className="timeline-stage-header">
                  <h4>{node.title}</h4>
                  <span className={`difficulty-badge ${node.difficulty}`}>
                    {node.difficulty}
                  </span>
                </div>

                <p>{node.description}</p>

                {/* Progress bar */}
                <div className="progress-bar-container">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${nodeProgress.progress}%` }}
                    />
                  </div>
                  <span className="progress-text">{nodeProgress.progress}%</span>
                </div>

                {/* Timeline details */}
                <div className="timeline-details">
                  <div className="detail-item">
                    <FiCalendar className="detail-icon" />
                    <span>{node.estimatedHours}h</span>
                  </div>
                  <div className="detail-item">
                    <span className="skill-count">{node.skillsCovered?.length || 0} skills</span>
                  </div>
                </div>
              </div>

              {/* Timeline connector */}
              {idx < nodes.length - 1 && <div className="timeline-connector" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Mind Map View
export function MindMapView({ nodes, connections }) {
  const [expandedNodes, setExpandedNodes] = useState(new Set());

  const toggleExpand = (nodeId) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const getChildNodes = (parentId) => {
    return connections
      .filter(c => c.fromNodeId === parentId)
      .map(c => nodes.find(n => n.nodeId === c.toNodeId))
      .filter(Boolean);
  };

  const renderMindMapNode = (node, depth = 0) => {
    const childNodes = getChildNodes(node.nodeId);
    const isExpanded = expandedNodes.has(node.nodeId);

    return (
      <div key={node.nodeId} className={`mindmap-node depth-${depth}`}>
        <div className="mindmap-node-content">
          <button
            className={`mindmap-expand-btn ${childNodes.length === 0 ? 'no-children' : ''}`}
            onClick={() => toggleExpand(node.nodeId)}
          >
            {childNodes.length > 0 && (
              <FiChevronDown
                className={`expand-icon ${isExpanded ? 'expanded' : ''}`}
              />
            )}
          </button>

          <div className={`mindmap-node-card difficulty-${node.difficulty}`}>
            <div className="mindmap-title">{node.title}</div>
            <div className="mindmap-time">{node.estimatedHours}h</div>
          </div>
        </div>

        {isExpanded && childNodes.length > 0 && (
          <div className="mindmap-children">
            {childNodes.map(child => renderMindMapNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const rootNodes = nodes.filter(
    n => !connections.some(c => c.toNodeId === n.nodeId)
  );

  return (
    <div className="mindmap-view">
      <div className="mindmap-header">
        <h3>Mind Map View</h3>
        <span className="mindmap-info">{nodes.length} nodes</span>
      </div>

      <div className="mindmap-container">
        {rootNodes.map(node => renderMindMapNode(node))}
      </div>
    </div>
  );
}

// Checklist View
export function ChecklistView({ nodes, progress, onProgressUpdate }) {
  const [filterDifficulty, setFilterDifficulty] = useState('all');

  const filteredNodes = filterDifficulty === 'all'
    ? nodes
    : nodes.filter(n => n.difficulty === filterDifficulty);

  const groupedNodes = filteredNodes.reduce((acc, node) => {
    const type = node.nodeType || 'skill';
    if (!acc[type]) acc[type] = [];
    acc[type].push(node);
    return acc;
  }, {});

  return (
    <div className="checklist-view">
      <div className="checklist-header">
        <h3>Learning Checklist</h3>
        <div className="checklist-filter">
          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
            className="difficulty-select"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            <option value="expert">Expert</option>
          </select>
        </div>
      </div>

      <div className="checklist-container">
        {Object.entries(groupedNodes).map(([type, typeNodes]) => (
          <div key={type} className="checklist-section">
            <h4 className="section-title">{type.charAt(0).toUpperCase() + type.slice(1)}s</h4>

            <div className="checklist-items">
              {typeNodes.map(node => {
                const nodeProgress = progress?.[node.nodeId] || {
                  status: 'not_started',
                  progress: 0
                };

                return (
                  <div
                    key={node.nodeId}
                    className={`checklist-item ${nodeProgress.status}`}
                  >
                    <div className="checklist-checkbox-wrapper">
                      <input
                        type="checkbox"
                        id={`checkbox-${node.nodeId}`}
                        checked={nodeProgress.status === 'completed'}
                        onChange={(e) => {
                          if (onProgressUpdate) {
                            onProgressUpdate(node.nodeId, {
                              status: e.target.checked ? 'completed' : 'not_started',
                              progress: e.target.checked ? 100 : 0
                            });
                          }
                        }}
                        className="checklist-checkbox"
                      />
                      <label htmlFor={`checkbox-${node.nodeId}`} className="checkbox-label">
                        <FiCheck className="check-icon" />
                      </label>
                    </div>

                    <div className="checklist-content">
                      <div className="checklist-title">{node.title}</div>
                      <div className="checklist-meta">
                        <span className={`difficulty-badge ${node.difficulty}`}>
                          {node.difficulty}
                        </span>
                        <span className="time-estimate">{node.estimatedHours}h</span>
                      </div>
                    </div>

                    <div className="checklist-progress">
                      {nodeProgress.status === 'completed' && (
                        <FiAward className="status-icon completed" />
                      )}
                      {nodeProgress.status === 'in_progress' && (
                        <div className="progress-indicator" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Skill Dependency Graph
export function SkillDependencyGraph({ nodes, connections }) {
  const getDependencies = (nodeId) => {
    return connections
      .filter(c => c.toNodeId === nodeId)
      .map(c => nodes.find(n => n.nodeId === c.fromNodeId))
      .filter(Boolean);
  };

  const getDependents = (nodeId) => {
    return connections
      .filter(c => c.fromNodeId === nodeId)
      .map(c => nodes.find(n => n.nodeId === c.toNodeId))
      .filter(Boolean);
  };

  return (
    <div className="skill-dependency-view">
      <div className="dependency-header">
        <h3>Skill Dependencies</h3>
        <span className="dependency-info">{connections.length} connections</span>
      </div>

      <div className="dependency-container">
        {nodes.map(node => {
          const prerequisites = getDependencies(node.nodeId);
          const dependents = getDependents(node.nodeId);

          return (
            <div key={node.nodeId} className="dependency-node">
              {/* Prerequisites */}
              {prerequisites.length > 0 && (
                <div className="prerequisite-section">
                  <div className="section-label">Prerequisites</div>
                  <div className="related-skills">
                    {prerequisites.map(prereq => (
                      <div key={prereq.nodeId} className="related-skill-badge">
                        {prereq.title}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Main Node */}
              <div className={`main-skill-node difficulty-${node.difficulty}`}>
                <div className="skill-title">{node.title}</div>
                <div className="skill-details">
                  <span>{node.estimatedHours}h</span>
                  <span>{node.skillsCovered?.length || 0} skills</span>
                </div>
              </div>

              {/* Dependents */}
              {dependents.length > 0 && (
                <div className="dependent-section">
                  <div className="section-label">Leads to</div>
                  <div className="related-skills">
                    {dependents.map(dependent => (
                      <div key={dependent.nodeId} className="related-skill-badge">
                        {dependent.title}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default { TimelineView, MindMapView, ChecklistView, SkillDependencyGraph };
