import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';

const FormattedTextNode = ({ data, selected, isConnectable }) => {
  const {
    text = 'Text',
    fontSize = 16,
    fontFamily = 'sans-serif',
    bold = false,
    italic = false,
    underline = false,
    textColor = '#ffffff',
    backgroundColor = 'rgba(0, 0, 0, 0)',
    textAlign = 'center',
  } = data;

  const getTextStyle = () => ({
    fontSize: `${fontSize}px`,
    fontFamily,
    fontWeight: bold ? 'bold' : 'normal',
    fontStyle: italic ? 'italic' : 'normal',
    textDecoration: underline ? 'underline' : 'none',
    color: textColor,
    backgroundColor,
    textAlign,
    whiteSpace: 'pre-wrap',
    wordWrap: 'break-word',
  });

  return (
    <div
      className={`text-node p-4 rounded-lg min-w-[120px] max-w-[400px] transition-all ${
        selected ? 'ring-2 ring-yellow-400 shadow-lg shadow-yellow-400/50' : 'shadow-md'
      }`}
      style={{
        backgroundColor: backgroundColor || 'rgba(55, 65, 81, 0.5)',
        border: `2px ${selected ? 'solid #60a5fa' : 'dashed #4b5563'}`,
      }}
    >
      <div style={getTextStyle()}>{text}</div>
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} />
      <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} />
    </div>
  );
};

export default FormattedTextNode;
