import React, { useState, useEffect } from 'react';
import { FiX, FiTrash2, FiPlus } from 'react-icons/fi';

const EnhancedNodeEditorPanel = ({ node, onUpdate, onDelete }) => {
  const [formData, setFormData] = useState(node?.data || {});
  const [expandedSections, setExpandedSections] = useState({
    basics: true,
    styling: false,
    skills: node?.type === 'roadmap',
    text: node?.type?.includes('text'),
    shape: node?.type?.includes('shape'),
    sticky: node?.type?.includes('sticky'),
    resources: false,
    notes: false,
  });

  const handleChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    onUpdate(updated);
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // For text formatting
  const toggleTextFormat = (format) => {
    handleChange(format, !formData[format]);
  };

  return (
    <div className="absolute right-4 top-24 w-96 bg-gray-900 border-2 border-blue-700 rounded-lg shadow-2xl p-6 z-40 max-h-[80vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 sticky top-0 bg-gray-900 pb-4 border-b border-gray-700">
        <div>
          <h2 className="text-white font-bold text-lg">Element Properties</h2>
          <p className="text-xs text-gray-500 mt-1">{node?.type || 'Unknown'}</p>
        </div>
        <button
          onClick={onDelete}
          className="text-red-400 hover:text-red-300 transition-colors p-2 hover:bg-red-900/20 rounded"
          title="Delete element"
        >
          <FiTrash2 size={20} />
        </button>
      </div>

      {/* BASIC PROPERTIES SECTION */}
      <div className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('basics')}
          className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
        >
          <span>📋 Properties</span>
          <span>{expandedSections.basics ? '▼' : '▶'}</span>
        </button>

        {expandedSections.basics && (
          <div className="p-4 bg-gray-900 space-y-4 border-t border-gray-700">
            {/* Title */}
            <div>
              <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Title</label>
              <input
                type="text"
                value={formData?.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
                className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                placeholder="Enter title"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Description</label>
              <textarea
                value={formData?.description || ''}
                onChange={(e) => handleChange('description', e.target.value)}
                className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 resize-none h-16 text-sm"
                placeholder="Enter description"
              />
            </div>

            {/* Difficulty & Hours (for roadmap nodes) */}
            {node?.type === 'roadmap' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Difficulty</label>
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
                  <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Hours</label>
                  <input
                    type="number"
                    min="1"
                    value={formData?.estimatedHours || 10}
                    onChange={(e) => handleChange('estimatedHours', parseInt(e.target.value) || 10)}
                    className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                    placeholder="10"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* TEXT FORMATTING SECTION */}
      {node?.type?.includes('text') && (
        <div className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('text')}
            className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
          >
            <span>✏️ Text Formatting</span>
            <span>{expandedSections.text ? '▼' : '▶'}</span>
          </button>

          {expandedSections.text && (
            <div className="p-4 bg-gray-900 space-y-4 border-t border-gray-700">
              {/* Text Content */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Content</label>
                <textarea
                  value={formData?.text || ''}
                  onChange={(e) => handleChange('text', e.target.value)}
                  className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 resize-none h-24 text-sm"
                  placeholder="Enter text content"
                />
              </div>

              {/* Font Settings */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Font Size</label>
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
                  <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Font</label>
                  <select
                    value={formData?.fontFamily || 'sans-serif'}
                    onChange={(e) => handleChange('fontFamily', e.target.value)}
                    className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                  >
                    <option value="sans-serif">Sans Serif</option>
                    <option value="serif">Serif</option>
                    <option value="monospace">Monospace</option>
                    <option value="cursive">Cursive</option>
                  </select>
                </div>
              </div>

              {/* Text Style Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => toggleTextFormat('bold')}
                  className={`flex-1 py-2 px-3 rounded font-bold transition-colors ${
                    formData?.bold
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  B
                </button>
                <button
                  onClick={() => toggleTextFormat('italic')}
                  className={`flex-1 py-2 px-3 rounded italic transition-colors ${
                    formData?.italic
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  I
                </button>
                <button
                  onClick={() => toggleTextFormat('underline')}
                  className={`flex-1 py-2 px-3 rounded underline transition-colors ${
                    formData?.underline
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  U
                </button>
              </div>

              {/* Text Color */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Text Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={formData?.textColor || '#ffffff'}
                    onChange={(e) => handleChange('textColor', e.target.value)}
                    className="flex-1 h-10 rounded cursor-pointer"
                  />
                  <span className="text-gray-400 text-sm">{formData?.textColor || '#ffffff'}</span>
                </div>
              </div>

              {/* Background Color */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Background</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={formData?.backgroundColor || '#000000'}
                    onChange={(e) => handleChange('backgroundColor', e.target.value)}
                    className="flex-1 h-10 rounded cursor-pointer"
                  />
                  <span className="text-gray-400 text-sm">{formData?.backgroundColor || '#000000'}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SHAPE SECTION */}
      {node?.type?.includes('shape') && (
        <div className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('shape')}
            className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
          >
            <span>⬜ Shape Settings</span>
            <span>{expandedSections.shape ? '▼' : '▶'}</span>
          </button>

          {expandedSections.shape && (
            <div className="p-4 bg-gray-900 space-y-4 border-t border-gray-700">
              {/* Shape Type */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Shape Type</label>
                <select
                  value={formData?.shapeType || 'rectangle'}
                  onChange={(e) => handleChange('shapeType', e.target.value)}
                  className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                >
                  <option value="rectangle">Rectangle</option>
                  <option value="circle">Circle</option>
                  <option value="diamond">Diamond</option>
                  <option value="triangle">Triangle</option>
                </select>
              </div>

              {/* Fill Color */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Fill Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={formData?.fillColor || '#3b82f6'}
                    onChange={(e) => handleChange('fillColor', e.target.value)}
                    className="flex-1 h-10 rounded cursor-pointer"
                  />
                  <span className="text-gray-400 text-sm">{formData?.fillColor || '#3b82f6'}</span>
                </div>
              </div>

              {/* Border Color */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Border Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={formData?.borderColor || '#1e40af'}
                    onChange={(e) => handleChange('borderColor', e.target.value)}
                    className="flex-1 h-10 rounded cursor-pointer"
                  />
                  <span className="text-gray-400 text-sm">{formData?.borderColor || '#1e40af'}</span>
                </div>
              </div>

              {/* Border Width */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Border Width</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData?.borderWidth || 2}
                  onChange={(e) => handleChange('borderWidth', parseInt(e.target.value) || 2)}
                  className="w-full"
                />
                <span className="text-gray-400 text-xs text-center block mt-1">{formData?.borderWidth || 2}px</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STICKY NOTE SECTION */}
      {node?.type?.includes('sticky') && (
        <div className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('sticky')}
            className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
          >
            <span>📌 Sticky Note</span>
            <span>{expandedSections.sticky ? '▼' : '▶'}</span>
          </button>

          {expandedSections.sticky && (
            <div className="p-4 bg-gray-900 space-y-4 border-t border-gray-700">
              {/* Content */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Content</label>
                <textarea
                  value={formData?.content || ''}
                  onChange={(e) => handleChange('content', e.target.value)}
                  className="w-full bg-gray-800 text-gray-900 border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 resize-none h-24 text-sm font-handwriting"
                  placeholder="Note content"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Color</label>
                <div className="flex gap-2">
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
                      title={color}
                    />
                  ))}
                </div>
              </div>

              {/* Font Size */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-1 uppercase">Font Size</label>
                <input
                  type="number"
                  min="8"
                  max="32"
                  value={formData?.fontSize || 14}
                  onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 14)}
                  className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* SKILLS SECTION (for roadmap nodes) */}
      {node?.type === 'roadmap' && (
        <div className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('skills')}
            className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
          >
            <span>🎯 Skills & Tags</span>
            <span>{expandedSections.skills ? '▼' : '▶'}</span>
          </button>

          {expandedSections.skills && (
            <div className="p-4 bg-gray-900 space-y-4 border-t border-gray-700">
              {/* Skills */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Skills Covered</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    id="skillInput"
                    placeholder="Add skill"
                    className="flex-1 bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const skills = formData?.skillsCovered || [];
                        if (!skills.includes(e.target.value.trim())) {
                          handleChange('skillsCovered', [...skills, e.target.value.trim()]);
                          e.target.value = '';
                        }
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      const input = document.getElementById('skillInput');
                      const skills = formData?.skillsCovered || [];
                      if (!skills.includes(input.value.trim())) {
                        handleChange('skillsCovered', [...skills, input.value.trim()]);
                        input.value = '';
                      }
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded transition-colors text-sm font-semibold"
                  >
                    <FiPlus size={16} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(formData?.skillsCovered || []).map((skill, idx) => (
                    <div
                      key={idx}
                      className="bg-blue-900 text-blue-200 px-2.5 py-1 rounded-full flex items-center gap-2 text-xs font-semibold"
                    >
                      {skill}
                      <button
                        onClick={() => {
                          handleChange(
                            'skillsCovered',
                            (formData?.skillsCovered || []).filter((s) => s !== skill)
                          );
                        }}
                        className="text-blue-300 hover:text-white transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Tags</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    id="tagInput"
                    placeholder="Add tag"
                    className="flex-1 bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const tags = formData?.tags || [];
                        if (!tags.includes(e.target.value.trim())) {
                          handleChange('tags', [...tags, e.target.value.trim()]);
                          e.target.value = '';
                        }
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      const input = document.getElementById('tagInput');
                      const tags = formData?.tags || [];
                      if (!tags.includes(input.value.trim())) {
                        handleChange('tags', [...tags, input.value.trim()]);
                        input.value = '';
                      }
                    }}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded transition-colors text-sm font-semibold"
                  >
                    <FiPlus size={16} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(formData?.tags || []).map((tag, idx) => (
                    <div
                      key={idx}
                      className="bg-purple-900 text-purple-200 px-2.5 py-1 rounded-full flex items-center gap-2 text-xs font-semibold"
                    >
                      {tag}
                      <button
                        onClick={() => {
                          handleChange(
                            'tags',
                            (formData?.tags || []).filter((t) => t !== tag)
                          );
                        }}
                        className="text-purple-300 hover:text-white transition-colors"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* RESOURCES SECTION */}
      <div className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('resources')}
          className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
        >
          <span>📚 Resources</span>
          <span>{expandedSections.resources ? '▼' : '▶'}</span>
        </button>

        {expandedSections.resources && (
          <div className="p-4 bg-gray-900 space-y-4 border-t border-gray-700">
            {/* Resources */}
            <div>
              <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Learning Resources</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  id="resourceInput"
                  placeholder="Add resource"
                  className="flex-1 bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      const resources = formData?.resources || [];
                      if (!resources.includes(e.target.value.trim())) {
                        handleChange('resources', [...resources, e.target.value.trim()]);
                        e.target.value = '';
                      }
                    }
                  }}
                />
                <button
                  onClick={() => {
                    const input = document.getElementById('resourceInput');
                    const resources = formData?.resources || [];
                    if (!resources.includes(input.value.trim())) {
                      handleChange('resources', [...resources, input.value.trim()]);
                      input.value = '';
                    }
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded transition-colors text-sm font-semibold"
                >
                  <FiPlus size={16} />
                </button>
              </div>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {(formData?.resources || []).map((resource, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-gray-800 p-2 rounded text-xs text-gray-300">
                    <span className="flex-1 break-all">{resource}</span>
                    <button
                      onClick={() => {
                        handleChange(
                          'resources',
                          (formData?.resources || []).filter((r) => r !== resource)
                        );
                      }}
                      className="text-gray-500 hover:text-white transition-colors flex-shrink-0"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Delete Button */}
      <button
        onClick={onDelete}
        className="w-full mt-6 bg-red-900 hover:bg-red-800 text-red-200 py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors text-sm"
      >
        <FiTrash2 size={16} />
        Delete Element
      </button>
    </div>
  );
};

export default EnhancedNodeEditorPanel;
