import React from 'react';
import { Handle, Position } from 'reactflow';

const StickyNode = ({ data, selected, id }) => {
  return (
    <div
      className={`w-48 h-48 p-3 bg-yellow-200 rounded-lg shadow-lg border-2 relative transform -rotate-1 ${
        selected ? 'border-black shadow-2xl rotate-0' : 'border-yellow-300'
      }`}
    >
      <p className="text-gray-900 text-sm leading-relaxed line-clamp-6 font-handwriting">
        {data?.title || 'Sticky note...'}
      </p>
      <div className="absolute bottom-2 right-2 w-3 h-3 bg-yellow-300 rounded-full opacity-50"></div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default StickyNode;
