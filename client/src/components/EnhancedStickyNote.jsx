import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

const EnhancedStickyNote = ({ data, selected, isConnectable }) => {
  const {
    content = 'New note',
    color = 'yellow',
    fontSize = 14,
  } = data;

  const colorClasses = {
    yellow: 'bg-yellow-300 text-gray-900',
    pink: 'bg-pink-300 text-gray-900',
    blue: 'bg-blue-300 text-gray-900',
    green: 'bg-green-300 text-gray-900',
    purple: 'bg-purple-300 text-gray-900',
    orange: 'bg-orange-300 text-gray-900',
  };

  const shadowClasses = {
    yellow: 'shadow-lg shadow-yellow-500/30',
    pink: 'shadow-lg shadow-pink-500/30',
    blue: 'shadow-lg shadow-blue-500/30',
    green: 'shadow-lg shadow-green-500/30',
    purple: 'shadow-lg shadow-purple-500/30',
    orange: 'shadow-lg shadow-orange-500/30',
  };

  return (
    <div
      className={`sticky-note w-48 h-48 ${colorClasses[color] || colorClasses.yellow} ${
        shadowClasses[color] || shadowClasses.yellow
      } p-4 rounded-sm transition-all relative group ${
        selected ? 'ring-2 ring-gray-900 scale-105' : ''
      }`}
      style={{
        transform: 'rotate(-2deg)',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
      }}
    >
      <div
        className="w-full h-full overflow-hidden text-sm font-handwriting whitespace-pre-wrap break-words"
        style={{ fontSize: `${fontSize}px` }}
      >
        {content}
      </div>

      {selected && (
        <div className="absolute -top-6 -right-2 w-3 h-3 bg-gray-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      )}

      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />
      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} />
    </div>
  );
};

export default EnhancedStickyNote;
