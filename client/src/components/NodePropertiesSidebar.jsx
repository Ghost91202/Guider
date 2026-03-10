import React, { useState, useEffect } from 'react';
import { FiTrash2, FiX, FiChevronDown } from 'react-icons/fi';

const NodePropertiesSidebar = ({ node, onUpdate, onDelete, onClose }) => {
  const [properties, setProperties] = useState(node?.data || {});
  const [expandedSections, setExpandedSections] = useState({
    basic: true,
    visual: true,
    text: true,
    advanced: false,
  });
  const nodeType = node?.type;

  useEffect(() => {
    setProperties(node?.data || {});
  }, [node?.id]);

  const handlePropertyChange = (key, value) => {
    const updated = { ...properties, [key]: value };
    setProperties(updated);
    onUpdate(updated);
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleDelete = () => {
    if (window.confirm('Delete this element?')) {
      onDelete();
      onClose();
    }
  };

  if (!node) return null;

  const Section = ({ title, section, children }) => (
    <div className="border-b border-gray-700">
      <button
        onClick={() => toggleSection(section)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-700/50 transition-colors"
      >
        <h4 className="font-semibold text-sm text-gray-300">{title}</h4>
        <FiChevronDown
          size={16}
          className={`transition-transform ${expandedSections[section] ? 'rotate-180' : ''}`}
        />
      </button>
      {expandedSections[section] && <div className="px-4 pb-4 space-y-3">{children}</div>}
    </div>
  );

  return (
    <div className="fixed right-0 top-16 h-[calc(100vh-64px)] w-80 bg-gray-900 border-l border-gray-700 shadow-2xl overflow-y-auto z-40">
      {/* Header */}
      <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
        <div>
          <h3 className="text-white font-semibold capitalize">Properties</h3>
          <p className="text-xs text-gray-400 mt-1">
            {nodeType === 'roadmap' ? 'Module' : nodeType}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-700 rounded transition-colors text-gray-400 hover:text-white"
        >
          <FiX size={18} />
        </button>
      </div>

      {/* Properties Content */}
      <div className="divide-y divide-gray-700">
        {/* BASIC PROPERTIES */}
        <Section title="📋 Basic Info" section="basic">
          <div className="space-y-3">
            {nodeType === 'roadmap' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Title</label>
                  <input
                    type="text"
                    value={properties.title || ''}
                    onChange={(e) => handlePropertyChange('title', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                    placeholder="Module title"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Description</label>
                  <textarea
                    value={properties.description || ''}
                    onChange={(e) => handlePropertyChange('description', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                    placeholder="Module description"
                    rows="3"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">Difficulty</label>
                    <select
                      value={properties.difficulty || 'beginner'}
                      onChange={(e) => handlePropertyChange('difficulty', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="expert">Expert</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">Hours</label>
                    <input
                      type="number"
                      value={properties.estimatedHours || 0}
                      onChange={(e) => handlePropertyChange('estimatedHours', parseInt(e.target.value))}
                      className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                      min="0"
                    />
                  </div>
                </div>
              </>
            )}

            {nodeType === 'formattedText' && (
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Content</label>
                <textarea
                  value={properties.text || ''}
                  onChange={(e) => handlePropertyChange('text', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                  rows="4"
                />
              </div>
            )}

            {nodeType === 'sticky' && (
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Note</label>
                <textarea
                  value={properties.content || ''}
                  onChange={(e) => handlePropertyChange('content', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                  rows="4"
                />
              </div>
            )}
          </div>
        </Section>

        {/* VISUAL PROPERTIES */}
        <Section title="🎨 Visual Design" section="visual">
          <div className="space-y-3">
            {/* Background Color */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-2">Background Color</label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={properties.backgroundColor || '#1f2937'}
                  onChange={(e) => handlePropertyChange('backgroundColor', e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer border border-gray-600"
                />
                <input
                  type="text"
                  value={properties.backgroundColor || '#1f2937'}
                  onChange={(e) => handlePropertyChange('backgroundColor', e.target.value)}
                  className="flex-1 px-2 py-1 bg-gray-700 text-white rounded border border-gray-600 text-xs"
                />
              </div>
            </div>

            {/* Border */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-2">Border</label>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={properties.borderColor || '#374151'}
                    onChange={(e) => handlePropertyChange('borderColor', e.target.value)}
                    className="w-10 h-8 rounded cursor-pointer border border-gray-600"
                  />
                  <input
                    type="range"
                    min="0"
                    max="8"
                    value={properties.borderWidth || 2}
                    onChange={(e) => handlePropertyChange('borderWidth', parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-xs text-gray-400 w-6">{properties.borderWidth || 2}px</span>
                </div>
              </div>
            </div>

            {/* Opacity */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-2">
                Opacity: {Math.round((properties.opacity || 1) * 100)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={properties.opacity || 1}
                onChange={(e) => handlePropertyChange('opacity', parseFloat(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Padding */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-2">Padding</label>
              <input
                type="range"
                min="0"
                max="32"
                value={properties.padding || 16}
                onChange={(e) => handlePropertyChange('padding', parseInt(e.target.value))}
                className="w-full"
              />
              <span className="text-xs text-gray-400">{properties.padding || 16}px</span>
            </div>

            {/* Shadow */}
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-gray-300">
                <input
                  type="checkbox"
                  checked={properties.shadow || false}
                  onChange={(e) => handlePropertyChange('shadow', e.target.checked)}
                  className="w-4 h-4"
                />
                Drop Shadow
              </label>
            </div>
          </div>
        </Section>

        {/* TEXT PROPERTIES */}
        {(nodeType === 'formattedText' || nodeType === 'roadmap' || nodeType === 'sticky') && (
          <Section title="✏️ Text Formatting" section="text">
            <div className="space-y-3">
              {/* Font Family */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Font Family</label>
                <select
                  value={properties.fontFamily || 'Inter'}
                  onChange={(e) => handlePropertyChange('fontFamily', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                >
                  <option value="Inter">Inter</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Courier">Courier</option>
                  <option value="Comic Sans MS">Comic Sans</option>
                </select>
              </div>

              {/* Font Size */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">
                  Font Size: {properties.fontSize || 16}px
                </label>
                <input
                  type="range"
                  min="10"
                  max="48"
                  value={properties.fontSize || 16}
                  onChange={(e) => handlePropertyChange('fontSize', parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              {/* Font Weight */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Font Weight</label>
                <select
                  value={properties.fontWeight || 'normal'}
                  onChange={(e) => handlePropertyChange('fontWeight', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                >
                  <option value="300">Light</option>
                  <option value="normal">Normal</option>
                  <option value="600">Semibold</option>
                  <option value="bold">Bold</option>
                </select>
              </div>

              {/* Text Color */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Text Color</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="color"
                    value={properties.textColor || '#ffffff'}
                    onChange={(e) => handlePropertyChange('textColor', e.target.value)}
                    className="w-12 h-10 rounded cursor-pointer border border-gray-600"
                  />
                  <input
                    type="text"
                    value={properties.textColor || '#ffffff'}
                    onChange={(e) => handlePropertyChange('textColor', e.target.value)}
                    className="flex-1 px-2 py-1 bg-gray-700 text-white rounded border border-gray-600 text-xs"
                  />
                </div>
              </div>

              {/* Text Alignment */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Alignment</label>
                <div className="flex gap-2">
                  {['left', 'center', 'right'].map((align) => (
                    <button
                      key={align}
                      onClick={() => handlePropertyChange('textAlign', align)}
                      className={`flex-1 px-3 py-2 rounded text-xs font-medium transition-colors ${
                        properties.textAlign === align
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                    >
                      {align.charAt(0).toUpperCase() + align.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Section>
        )}

        {/* SHAPE PROPERTIES */}
        {nodeType === 'shape' && (
          <Section title="⭐ Shape" section="advanced">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Shape Type</label>
                <select
                  value={properties.shapeType || 'rectangle'}
                  onChange={(e) => handlePropertyChange('shapeType', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none text-sm"
                >
                  <option value="rectangle">Rectangle</option>
                  <option value="rounded">Rounded Rectangle</option>
                  <option value="circle">Circle</option>
                  <option value="diamond">Diamond</option>
                  <option value="triangle">Triangle</option>
                  <option value="arrow">Arrow</option>
                  <option value="line">Line</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Fill Color</label>
                <input
                  type="color"
                  value={properties.fillColor || '#3b82f6'}
                  onChange={(e) => handlePropertyChange('fillColor', e.target.value)}
                  className="w-full h-10 rounded cursor-pointer border border-gray-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Corner Radius</label>
                <input
                  type="range"
                  min="0"
                  max="32"
                  value={properties.cornerRadius || 0}
                  onChange={(e) => handlePropertyChange('cornerRadius', parseInt(e.target.value))}
                  className="w-full"
                />
                <span className="text-xs text-gray-400">{properties.cornerRadius || 0}px</span>
              </div>
            </div>
          </Section>
        )}
      </div>

      {/* Delete Button */}
      <div className="sticky bottom-0 bg-gray-800 border-t border-gray-700 p-4">
        <button
          onClick={handleDelete}
          className="w-full px-4 py-2 bg-red-900 hover:bg-red-800 text-red-100 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors text-sm"
        >
          <FiTrash2 size={16} />
          Delete Element
        </button>
      </div>
    </div>
  );
};

export default NodePropertiesSidebar;
