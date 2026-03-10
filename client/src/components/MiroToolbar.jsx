import React from 'react';
import { FiSave, FiDownload, FiZoomIn, FiZoomOut, FiRotateCcw } from 'react-icons/fi';

const MiroToolbar = ({ onClear }) => {
  return (
    <div className="h-14 bg-gray-900 border-b border-gray-700 flex items-center px-4 gap-4">
      <h1 className="text-white font-semibold flex-1">Whiteboard</h1>

      <div className="flex items-center gap-3">
        <button
          className="p-2 rounded hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
          title="Save"
        >
          <FiSave size={20} />
        </button>

        <button
          className="p-2 rounded hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
          title="Export as Image"
        >
          <FiDownload size={20} />
        </button>

        <button
          className="p-2 rounded hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
          title="Zoom In"
        >
          <FiZoomIn size={20} />
        </button>

        <button
          className="p-2 rounded hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
          title="Zoom Out"
        >
          <FiZoomOut size={20} />
        </button>

        <button
          className="p-2 rounded hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
          title="Reset View"
        >
          <FiRotateCcw size={20} />
        </button>
      </div>
    </div>
  );
};

export default MiroToolbar;
