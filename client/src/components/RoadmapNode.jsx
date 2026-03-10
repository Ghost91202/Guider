import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { FiEdit2, FiTrash2, FiCopy } from 'react-icons/fi';

const RoadmapNode = ({ data, selected, id, isConnectable }) => {
  const [isHovering, setIsHovering] = useState(false);
  const difficulty = data?.difficulty || 'beginner';
  const difficultyColors = {
    beginner: 'bg-green-900 text-green-200',
    intermediate: 'bg-yellow-900 text-yellow-200',
    advanced: 'bg-red-900 text-red-200',
    expert: 'bg-purple-900 text-purple-200',
  };

  // Apply custom styling properties
  const customStyle = {
    backgroundColor: data?.backgroundColor || '#111827',
    color: data?.textColor || '#ffffff',
    borderColor: data?.borderColor || '#374151',
    borderWidth: `${data?.borderWidth || 2}px`,
    opacity: data?.opacity ?? 1,
    padding: `${data?.padding || 16}px`,
    fontFamily: data?.fontFamily || 'Inter',
    boxShadow: data?.shadow ? '0 20px 25px -5px rgba(0, 0, 0, 0.8)' : 'none',
    minWidth: '240px',
    borderRadius: '8px',
  };

  return (
    <div
      className={`transition-all cursor-pointer ${
        selected ? 'border-blue-400 shadow-2xl shadow-blue-500/50' : 'hover:border-gray-500'
      }`}
      style={customStyle}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />

      <div className="space-y-2 relative">
        {/* Quick Actions - Top Right */}
        {(isHovering || selected) && (
          <div className="absolute -top-3 -right-3 flex gap-1 z-10">
            <button
              className="w-7 h-7 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center text-xs transition-colors shadow-lg"
              title="Edit"
              onClick={() => data?.onEdit?.()}
            >
              <FiEdit2 size={14} />
            </button>
            <button
              className="w-7 h-7 bg-red-600 hover:bg-red-500 text-white rounded-full flex items-center justify-center text-xs transition-colors shadow-lg"
              title="Delete"
              onClick={() => data?.onDelete?.()}
            >
              <FiTrash2 size={14} />
            </button>
          </div>
        )}

        {/* Title */}
        <h3
          className="font-bold line-clamp-2"
          style={{
            fontSize: `${data?.fontSize || 16}px`,
            fontWeight: data?.fontWeight || 'bold',
            textAlign: data?.textAlign || 'left',
            fontFamily: data?.fontFamily || 'Inter',
          }}
        >
          {data?.title || 'Untitled Module'}
        </h3>

        {/* Description */}
        {data?.description && (
          <p
            className="line-clamp-2"
            style={{
              fontSize: `${(data?.fontSize || 16) - 2}px`,
              opacity: 0.8,
              fontFamily: data?.fontFamily || 'Inter',
            }}
          >
            {data.description}
          </p>
        )}

        {/* Metadata */}
        <div className="flex items-center justify-between pt-2 flex-wrap gap-2">
          <span
            className={`text-xs px-2 py-1 rounded ${difficultyColors[difficulty]}`}
            style={{
              fontSize: `${(data?.fontSize || 16) - 4}px`,
            }}
          >
            {difficulty?.charAt(0).toUpperCase() + difficulty?.slice(1)}
          </span>
          {data?.estimatedHours && (
            <span
              className="text-xs"
              style={{
                opacity: 0.7,
                fontSize: `${(data?.fontSize || 16) - 4}px`,
              }}
            >
              ⏱ {data.estimatedHours}h
            </span>
          )}
        </div>

        {/* Skills */}
        {data?.skillsCovered && data.skillsCovered.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-2">
            {data.skillsCovered.slice(0, 3).map((skill, idx) => (
              <span
                key={idx}
                className="text-xs bg-blue-900/40 text-blue-300 px-2 py-1 rounded border border-blue-700/50"
                style={{
                  fontSize: `${(data?.fontSize || 16) - 4}px`,
                }}
              >
                {skill}
              </span>
            ))}
            {data.skillsCovered.length > 3 && (
              <span
                className="text-xs"
                style={{
                  opacity: 0.7,
                  fontSize: `${(data?.fontSize || 16) - 4}px`,
                }}
              >
                +{data.skillsCovered.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Edit Hint */}
        {selected && (
          <div
            className="mt-3 pt-3 border-t text-xs"
            style={{
              borderColor: data?.borderColor || '#374151',
              opacity: 0.7,
            }}
          >
            💡 Double-click to edit
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} />
    </div>
  );
};

export default RoadmapNode;
