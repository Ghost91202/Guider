import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { FiTrash2 } from 'react-icons/fi';

const EditableShapeNode = ({ data, isSelected, selected }) => {
  const [isHovered, setIsHovered] = useState(false);
  const {
    shapeType = 'rectangle',
    fillColor = '#3b82f6',
    borderColor = '#1e40af',
    borderWidth = 2,
    width = 120,
    height = 80,
  } = data;

  const renderShape = () => {
    const strokeStyle = {
      stroke: borderColor,
      strokeWidth: borderWidth,
      fill: fillColor,
    };

    switch (shapeType) {
      case 'circle':
        return (
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            <circle
              cx={width / 2}
              cy={height / 2}
              r={Math.min(width, height) / 2 - borderWidth / 2}
              {...strokeStyle}
            />
          </svg>
        );
      case 'diamond':
        return (
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            <polygon
              points={`${width / 2},${borderWidth / 2} ${width - borderWidth / 2},${height / 2} ${width / 2},${height - borderWidth / 2} ${borderWidth / 2},${height / 2}`}
              {...strokeStyle}
            />
          </svg>
        );
      case 'triangle':
        return (
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            <polygon
              points={`${width / 2},${borderWidth} ${width - borderWidth},${height - borderWidth} ${borderWidth},${height - borderWidth}`}
              {...strokeStyle}
            />
          </svg>
        );
      case 'arrow':
        return (
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            <path
              d={`M ${borderWidth} ${height / 2} L ${width * 0.7} ${height / 2} L ${width * 0.7} ${height * 0.2} L ${width - borderWidth} ${height / 2} L ${width * 0.7} ${height * 0.8} L ${width * 0.7} ${height / 2}`}
              {...strokeStyle}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'line':
        return (
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            <line
              x1={borderWidth}
              y1={height / 2}
              x2={width - borderWidth}
              y2={height / 2}
              stroke={borderColor}
              strokeWidth={borderWidth}
              strokeLinecap="round"
            />
          </svg>
        );
      case 'rectangle':
      default:
        return (
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            <rect
              x={borderWidth / 2}
              y={borderWidth / 2}
              width={width - borderWidth}
              height={height - borderWidth}
              {...strokeStyle}
              rx="4"
            />
          </svg>
        );
    }
  };

  return (
    <div
      className={`relative flex items-center justify-center rounded-lg border-2 transition-all ${
        selected
          ? 'border-blue-500 shadow-lg shadow-blue-500/50'
          : 'border-transparent'
      }`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor: selected ? 'rgba(59, 130, 246, 0.05)' : 'transparent',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle type="target" position={Position.Top} />

      <div className="pointer-events-none">{renderShape()}</div>

      {(isHovered || selected) && (
        <button
          onClick={() => data.onDelete?.()}
          className="absolute top-1 right-1 p-1 rounded hover:bg-red-100 text-red-500 opacity-0 hover:opacity-100 transition-all"
          title="Delete"
        >
          <FiTrash2 size={16} />
        </button>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default EditableShapeNode;
