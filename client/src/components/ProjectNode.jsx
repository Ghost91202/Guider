import React from 'react';
import { Handle, Position } from 'reactflow';
import { FiCode } from 'react-icons/fi';

const ProjectNode = ({ data, selected, id }) => {
  return (
    <div
      className={`w-56 bg-gradient-to-br from-gray-900 to-black border-2 rounded-lg p-4 ${
        selected ? 'border-white shadow-2xl' : 'border-gray-700'
      }`}
    >
      <Handle type="target" position={Position.Top} />

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <FiCode className="text-white" />
          <h3 className="font-bold text-white text-lg line-clamp-2">{data?.title || 'Project'}</h3>
        </div>

        {data?.description && (
          <p className="text-gray-400 text-sm line-clamp-2">{data.description}</p>
        )}

        {data?.skillsRequired && data.skillsRequired.length > 0 && (
          <div className="pt-2 space-y-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Skills</p>
            <div className="flex flex-wrap gap-1">
              {data.skillsRequired.slice(0, 3).map((skill, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {data?.difficulty && (
          <div className="pt-2">
            <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">
              {data.difficulty}
            </span>
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default ProjectNode;
