import React from 'react';
import { Handle, Position } from 'reactflow';
import { FiAward } from 'react-icons/fi';

const SkillNode = ({ data, selected, id }) => {
  const proficiency = data?.proficiency || 'beginner';
  const proficiencyColors = {
    beginner: 'bg-blue-900 text-blue-200',
    intermediate: 'bg-purple-900 text-purple-200',
    expert: 'bg-pink-900 text-pink-200',
  };

  return (
    <div
      className={`w-56 bg-gradient-to-br from-gray-800 to-black border-2 rounded-lg p-4 ${
        selected ? 'border-white shadow-2xl' : 'border-gray-600'
      }`}
    >
      <Handle type="target" position={Position.Top} />

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <FiAward className="text-white" />
          <h3 className="font-bold text-white text-lg">{data?.title || 'Skill'}</h3>
        </div>

        {data?.description && (
          <p className="text-gray-400 text-sm line-clamp-2">{data.description}</p>
        )}

        <div className="flex items-center gap-2 pt-2">
          <div className="flex-1 bg-gray-700 rounded-full h-2">
            <div
              className="bg-white h-2 rounded-full"
              style={{
                width: `${(data?.yearsOfExperience || 0) * 10}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2">
          <span className={`text-xs px-2 py-1 rounded ${proficiencyColors[proficiency]}`}>
            {proficiency}
          </span>
          {data?.yearsOfExperience && (
            <span className="text-xs text-gray-500">{data.yearsOfExperience}y</span>
          )}
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default SkillNode;
