import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

const EnhancedShapeNode = ({ data, selected }) => {
  const {
    shapeType = 'rectangle',
    fillColor = '#3b82f6',
    borderColor = '#1e40af',
    borderWidth = 2,
    label = 'Shape',
  } = data;

  const getShapePath = () => {
    const size = 120;
    const half = size / 2;

    switch (shapeType) {
      case 'rectangle':
        return null; // Use div styling
      case 'circle':
        return null;
      case 'diamond':
        return `M ${size / 2} 0 L ${size} ${half} L ${size / 2} ${size} L 0 ${half} Z`;
      case 'triangle':
        return `M ${size / 2} 0 L ${size} ${size} L 0 ${size} Z`;
      default:
        return null;
    }
  };

  const getShapeStyle = () => {
    const baseStyle = {
      backgroundColor: fillColor,
      borderColor: borderColor,
      borderWidth: `${borderWidth}px`,
      borderStyle: 'solid',
    };

    switch (shapeType) {
      case 'circle':
        return { ...baseStyle, borderRadius: '50%', width: '120px', height: '120px' };
      case 'rectangle':
        return { ...baseStyle, borderRadius: '8px', width: '140px', height: '100px' };
      case 'diamond':
        return {
          ...baseStyle,
          width: '140px',
          height: '100px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: 'rotate(45deg)',
        };
      case 'triangle':
        return {
          ...baseStyle,
          width: '0',
          height: '0',
          borderLeft: '70px solid transparent',
          borderRight: '70px solid transparent',
          borderBottom: `120px solid ${fillColor}`,
          borderTop: 'none',
        };
      default:
        return baseStyle;
    }
  };

  return (
    <div
      className={`node-shape relative flex items-center justify-center p-2 transition-all ${
        selected ? 'ring-2 ring-cyan-400 shadow-lg shadow-cyan-400/50' : 'shadow-md'
      }`}
      style={{
        ...getShapeStyle(),
        opacity: 0.9,
      }}
    >
      {shapeType !== 'triangle' && (
        <span className="text-xs font-bold text-white text-center z-10 pointer-events-none">
          {label}
        </span>
      )}
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default EnhancedShapeNode;
