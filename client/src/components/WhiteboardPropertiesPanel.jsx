import React, { useState, useEffect } from 'react';
import { FiTrash2, FiCopy } from 'react-icons/fi';

const WhiteboardPropertiesPanel = ({
  node,
  onUpdate,
  onDelete,
  isEditing = false,
  onEditToggle,
}) => {
  const [properties, setProperties] = useState(node.data);
  const [activeTab, setActiveTab] = useState('basic');

  useEffect(() => {
    setProperties(node.data);
  }, [node.id, node.data]);

  const handlePropertyChange = (key, value) => {
    const updated = { ...properties, [key]: value };
    setProperties(updated);
    onUpdate(updated);
  };

  const renderTypeSpecificSettings = () => {
    if (node.type === 'text') {
      return (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-400 uppercase">Font Size</label>
            <input
              type="range"
              min="12"
              max="48"
              value={properties.fontSize || 16}
              onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value))}
              className="w-full"
            />
            <span className="text-sm text-gray-300">{properties.fontSize || 16}px</span>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Font Weight</label>
            <select
              value={properties.fontWeight || 'normal'}
              onChange={(e) => handlePropertyChange('fontWeight', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-md text-sm"
            >
              <option value="normal">Normal</option>
              <option value="bold">Bold</option>
              <option value="600">Semibold</option>
              <option value="300">Light</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Text Color</label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={properties.textColor || '#000000'}
                onChange={(e) => handlePropertyChange('textColor', e.target.value)}
                className="w-12 h-10 rounded cursor-pointer"
              />
              <span className="text-sm text-gray-300">{properties.textColor}</span>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Font Family</label>
            <select
              value={properties.fontFamily || 'Inter'}
              onChange={(e) => handlePropertyChange('fontFamily', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-md text-sm"
            >
              <option value="Inter">Inter</option>
              <option value="Georgia">Georgia</option>
              <option value="monospace">Monospace</option>
              <option value="Comic Sans MS">Comic Sans</option>
            </select>
          </div>
        </div>
      );
    }

    if (node.type === 'shape') {
      return (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-400 uppercase">Shape Type</label>
            <select
              value={properties.shapeType || 'rectangle'}
              onChange={(e) => handlePropertyChange('shapeType', e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-md text-sm"
            >
              <option value="rectangle">Rectangle</option>
              <option value="circle">Circle</option>
              <option value="diamond">Diamond</option>
              <option value="triangle">Triangle</option>
              <option value="arrow">Arrow</option>
              <option value="line">Line</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Fill Color</label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={properties.fillColor || '#3b82f6'}
                onChange={(e) => handlePropertyChange('fillColor', e.target.value)}
                className="w-12 h-10 rounded cursor-pointer"
              />
              <span className="text-sm text-gray-300">{properties.fillColor}</span>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Border Color</label>
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={properties.borderColor || '#1e40af'}
                onChange={(e) => handlePropertyChange('borderColor', e.target.value)}
                className="w-12 h-10 rounded cursor-pointer"
              />
              <span className="text-sm text-gray-300">{properties.borderColor}</span>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Border Width</label>
            <input
              type="range"
              min="1"
              max="8"
              value={properties.borderWidth || 2}
              onChange={(e) => handlePropertyChange('borderWidth', parseInt(e.target.value))}
              className="w-full"
            />
            <span className="text-sm text-gray-300">{properties.borderWidth || 2}px</span>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Width</label>
            <input
              type="number"
              value={properties.width || 120}
              onChange={(e) => handlePropertyChange('width', parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-md text-sm"
            />
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Height</label>
            <input
              type="number"
              value={properties.height || 80}
              onChange={(e) => handlePropertyChange('height', parseInt(e.target.value))}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-md text-sm"
            />
          </div>
        </div>
      );
    }

    if (node.type === 'sticky') {
      return (
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-400 uppercase">Note Color</label>
            <div className="grid grid-cols-5 gap-2">
              {['yellow', 'pink', 'blue', 'green', 'purple'].map((c) => (
                <button
                  key={c}
                  onClick={() => handlePropertyChange('color', c)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    properties.color === c ? 'border-white' : 'border-gray-600'
                  } ${
                    c === 'yellow'
                      ? 'bg-yellow-300'
                      : c === 'pink'
                      ? 'bg-pink-300'
                      : c === 'blue'
                      ? 'bg-blue-300'
                      : c === 'green'
                      ? 'bg-green-300'
                      : 'bg-purple-300'
                  }`}
                  title={c}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 uppercase">Font Size</label>
            <input
              type="range"
              min="10"
              max="20"
              value={properties.fontSize || 14}
              onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value))}
              className="w-full"
            />
            <span className="text-sm text-gray-300">{properties.fontSize || 14}px</span>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="w-72 bg-gray-900 border-l border-gray-700 flex flex-col h-full shadow-lg">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-700">
        <h3 className="text-white font-semibold mb-1">
          {node.type === 'text'
            ? 'Text'
            : node.type === 'shape'
            ? 'Shape'
            : node.type === 'sticky'
            ? 'Sticky Note'
            : 'Element'}
        </h3>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Tabs */}
        <div className="flex gap-2 border-b border-gray-700">
          <button
            onClick={() => setActiveTab('basic')}
            className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'basic'
                ? 'text-blue-400 border-blue-400'
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            Properties
          </button>
          <button
            onClick={() => setActiveTab('info')}
            className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'info'
                ? 'text-blue-400 border-blue-400'
                : 'text-gray-400 border-transparent hover:text-white'
            }`}
          >
            Info
          </button>
        </div>

        {activeTab === 'basic' && renderTypeSpecificSettings()}

        {activeTab === 'info' && (
          <div className="text-sm text-gray-400 space-y-2">
            <div>
              <span className="text-gray-500">ID:</span> <span className="text-gray-300 font-mono text-xs">{node.id.slice(0, 8)}</span>
            </div>
            <div>
              <span className="text-gray-500">Type:</span> <span className="text-gray-300">{node.type}</span>
            </div>
            <div>
              <span className="text-gray-500">Position:</span>
              <span className="text-gray-300 block">
                X: {Math.round(node.position.x)}, Y: {Math.round(node.position.y)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="border-t border-gray-700 p-4 flex gap-2">
        <button
          onClick={() => {
            navigator.clipboard.writeText(JSON.stringify(node.data));
          }}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white transition-colors text-sm font-medium"
          title="Copy"
        >
          <FiCopy size={16} />
          Copy
        </button>

        <button
          onClick={onDelete}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded bg-red-900/30 hover:bg-red-900/50 text-red-400 hover:text-red-300 transition-colors text-sm font-medium"
          title="Delete"
        >
          <FiTrash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default WhiteboardPropertiesPanel;
