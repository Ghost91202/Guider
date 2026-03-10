import React, { useState, useEffect } from 'react';
import { FiX, FiTrash2 } from 'react-icons/fi';

const WhiteboardElementPanel = ({ element, onUpdate, onDelete }) => {
  const [formData, setFormData] = useState(element?.data || {});

  useEffect(() => {
    setFormData(element?.data || {});
  }, [element]);

  const handleChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    onUpdate(updated);
  };

  return (
    <div className="w-80 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl p-6 overflow-y-auto max-h-[calc(100vh-120px)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-700">
        <h3 className="text-white font-bold text-lg">Element Properties</h3>
        <button
          onClick={onDelete}
          className="p-1 hover:bg-red-900/30 rounded text-red-400 hover:text-red-300 transition-colors"
          title="Delete element"
        >
          <FiTrash2 size={20} />
        </button>
      </div>

      {/* Type */}
      <div className="mb-4">
        <p className="text-gray-400 text-xs uppercase font-semibold mb-2">Type</p>
        <p className="text-white text-sm bg-gray-800 px-3 py-2 rounded">{element?.type || 'Unknown'}</p>
      </div>

      {/* Basic Properties */}
      {element?.type === 'roadmap' && (
        <>
          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Title</label>
            <input
              type="text"
              value={formData?.title || ''}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
              placeholder="Node title"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Description</label>
            <textarea
              value={formData?.description || ''}
              onChange={(e) => handleChange('description', e.target.value)}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 resize-none h-20 text-sm"
              placeholder="Add description"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Difficulty</label>
              <select
                value={formData?.difficulty || 'beginner'}
                onChange={(e) => handleChange('difficulty', e.target.value)}
                className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Hours</label>
              <input
                type="number"
                min="1"
                value={formData?.estimatedHours || 10}
                onChange={(e) => handleChange('estimatedHours', parseInt(e.target.value) || 10)}
                className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
              />
            </div>
          </div>
        </>
      )}

      {/* Text Properties */}
      {element?.type === 'formattedText' && (
        <>
          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Content</label>
            <textarea
              value={formData?.text || ''}
              onChange={(e) => handleChange('text', e.target.value)}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 resize-none h-20 text-sm"
              placeholder="Text content"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Font Family</label>
            <select
              value={formData?.fontFamily || 'sans-serif'}
              onChange={(e) => handleChange('fontFamily', e.target.value)}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
            >
              <option value="sans-serif">Sans Serif</option>
              <option value="serif">Serif</option>
              <option value="monospace">Monospace</option>
              <option value="cursive">Cursive</option>
              <option value="Georgia">Georgia</option>
              <option value="Courier">Courier New</option>
              <option value="Trebuchet">Trebuchet MS</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Size</label>
              <input
                type="number"
                min="8"
                max="72"
                value={formData?.fontSize || 16}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 16)}
                className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Weight</label>
              <select
                value={formData?.bold ? 'bold' : 'normal'}
                onChange={(e) => handleChange('bold', e.target.value === 'bold')}
                className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Text Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData?.textColor || '#ffffff'}
                  onChange={(e) => handleChange('textColor', e.target.value)}
                  className="flex-1 h-10 rounded cursor-pointer"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Background</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={formData?.backgroundColor || '#000000'}
                  onChange={(e) => handleChange('backgroundColor', e.target.value)}
                  className="flex-1 h-10 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => handleChange('bold', !formData?.bold)}
              className={`flex-1 py-2 px-3 rounded font-bold transition-colors text-sm ${
                formData?.bold
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              B
            </button>
            <button
              onClick={() => handleChange('italic', !formData?.italic)}
              className={`flex-1 py-2 px-3 rounded italic transition-colors text-sm ${
                formData?.italic
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              I
            </button>
            <button
              onClick={() => handleChange('underline', !formData?.underline)}
              className={`flex-1 py-2 px-3 rounded underline transition-colors text-sm ${
                formData?.underline
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              U
            </button>
          </div>
        </>
      )}

      {/* Shape Properties */}
      {element?.type === 'shape' && (
        <>
          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Shape</label>
            <select
              value={formData?.shapeType || 'rectangle'}
              onChange={(e) => handleChange('shapeType', e.target.value)}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
            >
              <option value="rectangle">Rectangle</option>
              <option value="circle">Circle</option>
              <option value="diamond">Diamond</option>
              <option value="triangle">Triangle</option>
              <option value="line">Line</option>
              <option value="arrow">Arrow</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Fill Color</label>
              <input
                type="color"
                value={formData?.fillColor || '#3b82f6'}
                onChange={(e) => handleChange('fillColor', e.target.value)}
                className="w-full h-10 rounded cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Border Color</label>
              <input
                type="color"
                value={formData?.borderColor || '#1e40af'}
                onChange={(e) => handleChange('borderColor', e.target.value)}
                className="w-full h-10 rounded cursor-pointer"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Border Width</label>
            <input
              type="range"
              min="1"
              max="10"
              value={formData?.borderWidth || 2}
              onChange={(e) => handleChange('borderWidth', parseInt(e.target.value) || 2)}
              className="w-full"
            />
            <p className="text-gray-500 text-xs mt-1 text-center">{formData?.borderWidth || 2}px</p>
          </div>
        </>
      )}

      {/* Sticky Note Properties */}
      {element?.type === 'sticky' && (
        <>
          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Content</label>
            <textarea
              value={formData?.content || ''}
              onChange={(e) => handleChange('content', e.target.value)}
              className="w-full bg-gray-800 text-gray-900 border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 resize-none h-20 text-sm"
              placeholder="Note content"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Color</label>
            <div className="flex gap-2 flex-wrap">
              {['yellow', 'pink', 'blue', 'green', 'purple', 'orange'].map((color) => (
                <button
                  key={color}
                  onClick={() => handleChange('color', color)}
                  className={`w-8 h-8 rounded cursor-pointer transition-transform ${
                    formData?.color === color ? 'ring-2 ring-white scale-110' : ''
                  }`}
                  style={{
                    backgroundColor: {
                      yellow: '#fbbf24',
                      pink: '#f472b6',
                      blue: '#60a5fa',
                      green: '#4ade80',
                      purple: '#c084fc',
                      orange: '#fb923c',
                    }[color],
                  }}
                />
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 text-xs uppercase font-semibold mb-2">Font Size</label>
            <input
              type="number"
              min="8"
              max="32"
              value={formData?.fontSize || 14}
              onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 14)}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>
        </>
      )}

      {/* Delete Button */}
      <button
        onClick={onDelete}
        className="w-full mt-6 bg-red-900 hover:bg-red-800 text-red-200 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors text-sm"
      >
        <FiTrash2 size={16} />
        Delete
      </button>
    </div>
  );
};

export default WhiteboardElementPanel;
