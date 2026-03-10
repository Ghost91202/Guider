import React from 'react';
import { FiPlus, FiType, FiSquare, FiCircle, FiTriangle, FiSave, FiDownload } from 'react-icons/fi';

const WhiteboardToolbar = ({
  shapeType,
  setShapeType,
  onAddNode,
  onAddText,
  onAddShape,
  onAddSticky,
}) => {
  const shapes = [
    { id: 'rectangle', label: 'Rectangle' },
    { id: 'circle', label: 'Circle' },
    { id: 'diamond', label: 'Diamond' },
    { id: 'triangle', label: 'Triangle' },
    { id: 'line', label: 'Line' },
    { id: 'arrow', label: 'Arrow' },
  ];

  return (
    <div className="bg-gray-900 border-b border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Element buttons */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Add Element</span>

          <button
            onClick={onAddNode}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
            title="Add learning node"
          >
            <FiPlus size={16} />
            Node
          </button>

          <button
            onClick={onAddText}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
            title="Add text block"
          >
            <FiType size={16} />
            Text
          </button>

          <button
            onClick={onAddSticky}
            className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
            title="Add sticky note"
          >
            📌 Sticky
          </button>

          {/* Shape selector */}
          <div className="border-l border-gray-700 pl-3">
            <select
              value={shapeType}
              onChange={(e) => setShapeType(e.target.value)}
              className="bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            >
              {shapes.map((shape) => (
                <option key={shape.id} value={shape.id}>
                  {shape.label}
                </option>
              ))}
            </select>

            <button
              onClick={onAddShape}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 mt-2"
              title="Add shape"
            >
              <FiSquare size={16} />
              Shape
            </button>
          </div>
        </div>

        {/* Right: Save buttons */}
        <div className="flex items-center gap-3">
          <button
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
            title="Save whiteboard"
          >
            <FiSave size={16} />
            Save
          </button>

          <button
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
            title="Export"
          >
            <FiDownload size={16} />
            Export
          </button>
        </div>
      </div>
    </div>
  );
};

export default WhiteboardToolbar;
