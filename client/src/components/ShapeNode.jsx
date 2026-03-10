import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

const ShapeNode = ({ data, selected, id }) => {
  const shapeType = data?.shapeType || 'rectangle';
  const color = data?.color || '#3b82f6';
  const label = data?.label || 'Shape';

  const shapeProps = {
    className: `w-32 h-32 border-2 flex items-center justify-center cursor-move transition-all ${
      selected ? 'border-white shadow-2xl' : 'border-gray-700'
    }`,
    style: {
      backgroundColor: color + '20',
      borderColor: selected ? 'white' : color,
    },
  };

  const renderShape = () => {
    switch (shapeType) {
      case 'circle':
        return (
          <div
            {...shapeProps}
            className={`${shapeProps.className} rounded-full`}
          >
            <span className="text-white text-xs font-semibold text-center px-2">{label}</span>
          </div>
        );

      case 'diamond':
        return (
          <div
            {...shapeProps}
            style={{
              ...shapeProps.style,
              transform: 'rotate(45deg)',
              width: '96px',
              height: '96px',
            }}
          >
            <div style={{ transform: 'rotate(-45deg)' }}>
              <span className="text-white text-xs font-semibold text-center">{label}</span>
            </div>
          </div>
        );

      case 'triangle':
        return (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: '48px solid transparent',
              borderRight: '48px solid transparent',
              borderBottom: `96px solid ${color}`,
              opacity: selected ? 1 : 0.8,
              filter: selected ? 'drop-shadow(0 0 8px white)' : 'none',
            }}
          />
        );

      default: // rectangle
        return (
          <div
            {...shapeProps}
            className={`${shapeProps.className} rounded-lg`}
          >
            <span className="text-white text-xs font-semibold text-center px-2">{label}</span>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {renderShape()}
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default ShapeNode;
