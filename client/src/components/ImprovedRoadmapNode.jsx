import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

const ImprovedRoadmapNode = ({ data, selected, isConnectable, id }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(data.title || 'Node');

  const handleDoubleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    // Update will be handled by parent
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditTitle(data.title || 'Node');
    }
  };

  const getDifficultyColor = () => {
    const difficulty = data.difficulty || 'beginner';
    switch (difficulty) {
      case 'beginner':
        return '#10b981'; // green
      case 'intermediate':
        return '#f59e0b'; // amber
      case 'advanced':
        return '#ef4444'; // red
      case 'expert':
        return '#8b5cf6'; // purple
      default:
        return '#3b82f6'; // blue
    }
  };

  return (
    <div
      className={`roadmap-node px-4 py-3 rounded-lg min-w-[140px] max-w-[240px] shadow-lg transition-all ${
        selected ? 'ring-2 ring-cyan-400 shadow-cyan-400/50' : 'shadow-md'
      }`}
      style={{
        backgroundColor: getDifficultyColor(),
        opacity: 0.9,
        position: 'relative',
      }}
      onDoubleClick={handleDoubleClick}
    >
      {isEditing ? (
        <input
          autoFocus
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="w-full bg-white text-gray-900 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-blue-500 text-sm font-bold"
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <div className="pointer-events-none">
          <h3 className="text-white font-bold text-sm break-words">{editTitle}</h3>
          {data.description && (
            <p className="text-xs text-gray-100 mt-1 opacity-75">{data.description}</p>
          )}
          {data.estimatedHours && (
            <div className="text-xs text-gray-100 mt-2 opacity-75">
              ⏱️ {data.estimatedHours}h
            </div>
          )}
        </div>
      )}

      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />
      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} />
    </div>
  );
};

export default ImprovedRoadmapNode;
