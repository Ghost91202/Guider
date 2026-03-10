import React from 'react';
import { Handle, Position } from 'reactflow';

const TextNode = ({ data, selected, id }) => {
  return (
    <div
      className={`px-4 py-2 rounded bg-white border-2 ${
        selected ? 'border-black shadow-lg' : 'border-gray-300'
      }`}
    >
      <p className="text-gray-900 max-w-xs break-words text-sm">{data?.title || 'Text'}</p>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default TextNode;
