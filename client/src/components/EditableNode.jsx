import React, { useState, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { FiTrash2 } from 'react-icons/fi';

const EditableNode = ({ data, isSelected, selected }) => {
  const [text, setText] = useState(data.text || '');
  const [isEditing, setIsEditing] = useState(data.isEditing);
  const [fontSize, setFontSize] = useState(data.fontSize || 16);
  const [fontWeight, setFontWeight] = useState(data.fontWeight || 'normal');
  const [textColor, setTextColor] = useState(data.textColor || '#000000');
  const inputRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (data.onUpdate) {
      data.onUpdate({
        text,
        fontSize,
        fontWeight,
        textColor,
      });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsEditing(false);
    } else if (e.key === 'Enter' && e.ctrlKey) {
      handleBlur();
    }
  };

  return (
    <div
      className={`relative px-4 py-2 rounded-lg border-2 transition-colors ${
        selected
          ? 'border-blue-500 bg-blue-50'
          : isEditing
          ? 'border-blue-400 bg-white'
          : 'border-gray-200 bg-white'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle type="target" position={Position.Top} />

      {isEditing ? (
        <textarea
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          style={{
            fontSize: `${fontSize}px`,
            fontWeight,
            color: textColor,
            resize: 'none',
            minWidth: '150px',
            minHeight: '60px',
            fontFamily: 'Inter, sans-serif',
          }}
          className="w-full bg-transparent border none outline-none"
        />
      ) : (
        <p
          onClick={handleDoubleClick}
          onDoubleClick={handleDoubleClick}
          style={{
            fontSize: `${fontSize}px`,
            fontWeight,
            color: textColor,
            fontFamily: 'Inter, sans-serif',
            cursor: 'text',
            minHeight: 'auto',
          }}
          className="break-words"
        >
          {text || 'Double-click to edit'}
        </p>
      )}

      {(isHovered || selected) && !isEditing && (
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

export default EditableNode;
