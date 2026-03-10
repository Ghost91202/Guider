import React from 'react';
import {
  FiMove,
  FiPlus,
  FiX,
  FiSquare,
  FiType,
  FiLink2,
  FiSave,
  FiRotateCcw,
  FiCopy,
  FiPenTool,
  FiCode,
} from 'react-icons/fi';
import { useCanvasStore } from '../store/canvasStore';

const CanvasToolbar = ({ toolMode, setToolMode, onAddNode, onReset, onSave, onDuplicate }) => {
  const { undo, redo, clearCanvas } = useCanvasStore();

  const tools = [
    {
      id: 'select',
      icon: FiMove,
      label: 'Select',
      shortcut: 'V',
      tooltip: 'Select and move nodes',
      color: 'blue',
    },
    {
      id: 'addNode',
      icon: FiPlus,
      label: 'Add Node',
      shortcut: 'A',
      tooltip: 'Add a new learning node',
      color: 'green',
    },
    {
      id: 'addText',
      icon: FiType,
      label: 'Text',
      shortcut: 'T',
      tooltip: 'Add formatted text',
      color: 'purple',
    },
    {
      id: 'addSticky',
      icon: FiCode,
      label: 'Sticky',
      shortcut: 'S',
      tooltip: 'Add sticky note',
      color: 'yellow',
    },
    {
      id: 'addShape',
      icon: FiSquare,
      label: 'Shape',
      shortcut: 'R',
      tooltip: 'Add shapes (rectangle, circle, etc)',
      color: 'red',
    },
    {
      id: 'connect',
      icon: FiLink2,
      label: 'Connect',
      shortcut: 'C',
      tooltip: 'Connect nodes with edges',
      color: 'cyan',
    },
    {
      id: 'delete',
      icon: FiX,
      label: 'Delete',
      shortcut: 'D',
      tooltip: 'Delete selected elements',
      color: 'red',
    },
  ];

  return (
    <div className="bg-gray-900 border-b border-gray-700 px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
      {/* Left: Tool buttons */}
      <div className="flex items-center gap-1">
        <span className="text-xs text-gray-500 uppercase tracking-widest mr-2 font-bold">Tools</span>
        <div className="flex gap-1 bg-gray-800 p-1 rounded-lg">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => setToolMode(tool.id)}
                className={`p-2.5 rounded transition-all relative group text-sm font-semibold ${
                  toolMode === tool.id
                    ? `bg-${tool.color}-600 text-white shadow-lg shadow-${tool.color}-500/50 scale-105`
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                title={`${tool.tooltip} (${tool.shortcut})`}
              >
                <Icon size={18} />
                <span className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none z-50 border border-gray-700">
                  {tool.label} ({tool.shortcut})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center: Canvas title */}
      <h1 className="text-white font-bold text-lg flex-shrink-0">Career Roadmap Canvas</h1>

      {/* Right: Action buttons */}
      <div className="flex items-center gap-1 bg-gray-800 p-1 rounded-lg">
        <button
          onClick={undo}
          className="px-2 py-2 text-sm bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
          title="Undo (Ctrl+Z)"
        >
          ↶
        </button>

        <button
          onClick={redo}
          className="px-2 py-2 text-sm bg-gray-700 text-gray-300 rounded hover:bg-gray-600 transition-colors"
          title="Redo (Ctrl+Y)"
        >
          ↷
        </button>

        <div className="w-px h-6 bg-gray-600"></div>

        <button
          onClick={onDuplicate}
          className="p-2 text-gray-400 hover:text-gray-300 rounded hover:bg-gray-700 transition-colors"
          title="Duplicate (Ctrl+D)"
        >
          <FiCopy size={18} />
        </button>

        <button
          onClick={onReset}
          className="p-2 text-gray-400 hover:text-gray-300 rounded hover:bg-gray-700 transition-colors"
          title="Fit to view"
        >
          <FiRotateCcw size={18} />
        </button>

        <div className="w-px h-6 bg-gray-600"></div>

        <button
          onClick={onSave}
          className="px-4 py-2 text-sm bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <FiSave size={16} />
          Save
        </button>

        <button
          onClick={() => {
            if (window.confirm('Clear entire canvas? This cannot be undone.')) {
              clearCanvas();
            }
          }}
          className="px-3 py-2 text-sm bg-red-900 text-red-200 rounded hover:bg-red-800 transition-colors"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default CanvasToolbar;
