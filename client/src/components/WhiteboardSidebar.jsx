import React from 'react';
import {
  FiMove,
  FiType,
  FiSquare,
  FiCircle,
  FiArrowRight,
  FiEdit2,
  FiImage,
  FiDownload,
} from 'react-icons/fi';
import { MdTouchApp } from 'react-icons/md';

const WhiteboardSidebar = ({
  toolMode,
  setToolMode,
  onAddText,
  onAddShape,
  onAddSticky,
  shapeType,
  setShapeType,
}) => {
  const tools = [
    { id: 'select', icon: FiMove, label: 'Select', action: () => setToolMode('select') },
    { id: 'text', icon: FiType, label: 'Text', action: onAddText },
    { id: 'sticky', icon: MdTouchApp, label: 'Sticky Note', action: onAddSticky },
  ];

  const shapes = [
    { id: 'rectangle', icon: FiSquare, label: 'Rectangle' },
    { id: 'circle', icon: FiCircle, label: 'Circle' },
    { id: 'diamond', icon: '◇', label: 'Diamond' },
    { id: 'arrow', icon: FiArrowRight, label: 'Arrow' },
  ];

  return (
    <div className="w-20 bg-gray-900 border-r border-gray-700 flex flex-col items-center py-4 gap-2">
      {/* Main Tools */}
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={tool.action}
          className={`p-3 rounded-lg transition-colors ${
            toolMode === tool.id
              ? 'bg-blue-600 text-white'
              : 'text-gray-400 hover:bg-gray-800 hover:text-white'
          }`}
          title={tool.label}
        >
          <tool.icon size={24} />
        </button>
      ))}

      <div className="h-px bg-gray-700 w-full my-2" />

      {/* Shape Selector */}
      <div className="flex flex-col gap-1">
        {shapes.map((shape) => (
          <button
            key={shape.id}
            onClick={() => {
              setShapeType(shape.id);
              onAddShape();
            }}
            className={`p-2 rounded-lg transition-colors text-sm ${
              shapeType === shape.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
            title={shape.label}
          >
            {typeof shape.icon === 'string' ? (
              <span className="text-xl">{shape.icon}</span>
            ) : (
              <shape.icon size={20} />
            )}
          </button>
        ))}
      </div>

      <div className="h-px bg-gray-700 w-full my-2" />

      {/* Additional Options */}
      <button
        className="p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
        title="Draw"
      >
        <FiEdit2 size={24} />
      </button>

      <button
        className="p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
        title="Insert Image"
      >
        <FiImage size={24} />
      </button>

      <div className="mt-auto">
        <button
          className="p-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
          title="Export"
        >
          <FiDownload size={24} />
        </button>
      </div>
    </div>
  );
};

export default WhiteboardSidebar;
