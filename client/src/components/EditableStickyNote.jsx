import React, { useState, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { FiTrash2 } from 'react-icons/fi';

const EditableStickyNote = ({ data, isSelected, selected }) => {
  const [content, setContent] = useState(data.content || '');
  const [isEditing, setIsEditing] = useState(data.isEditing);
  const [color, setColor] = useState(data.color || 'yellow');
  const inputRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const colors = {
    yellow: { bg: 'bg-yellow-300', text: 'text-yellow-900' },
    pink: { bg: 'bg-pink-300', text: 'text-pink-900' },
    blue: { bg: 'bg-blue-300', text: 'text-blue-900' },
    green: { bg: 'bg-green-300', text: 'text-green-900' },
    purple: { bg: 'bg-purple-300', text: 'text-purple-900' },
  };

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
      data.onUpdate({ content, color });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsEditing(false);
    }
  };

  const { bg, text } = colors[color] || colors.yellow;

  return (
    <div
      className={`relative w-48 h-48 p-4 rounded-lg shadow-md border-2 transition-all ${bg} ${text} ${
        selected ? 'border-gray-700 shadow-lg' : 'border-transparent'
      }`}
      style={{
        transform: 'rotate(-2deg)',
        backgroundColor: selected ? undefined : undefined,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle type="target" position={Position.Top} />

      {isEditing ? (
        <textarea
          ref={inputRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={`w-full h-full bg-transparent border-none outline-none resize-none ${text} font-semibold text-sm leading-relaxed`}
          style={{ fontFamily: 'Comic Sans MS, cursive' }}
        />
      ) : (
        <p
          onClick={handleDoubleClick}
          onDoubleClick={handleDoubleClick}
          className={`w-full h-full overflow-hidden text-wrap break-words text-sm leading-relaxed font-medium cursor-pointer whitespace-pre-wrap`}
          style={{ fontFamily: 'Comic Sans MS, cursive' }}
        >
          {content || 'Click to add note...'}
        </p>
      )}

      {/* Color Selector */}
      {selected && (
        <div className="absolute bottom-1 right-1 flex gap-1">
          {Object.keys(colors).map((c) => (
            <button
              key={c}
              onClick={() => {
                setColor(c);
                if (data.onUpdate) {
                  data.onUpdate({ content, color: c });
                }
              }}
              className={`w-3 h-3 rounded-full border border-gray-500 ${
                colors[c].bg
              }`}
              title={c}
            />
          ))}
        </div>
      )}

      {(isHovered || selected) && (
        <button
          onClick={() => data.onDelete?.()}
          className="absolute top-1 right-1 p-1 rounded hover:bg-red-400 text-red-700 opacity-0 hover:opacity-100 transition-all"
          title="Delete"
        >
          <FiTrash2 size={14} />
        </button>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default EditableStickyNote;
