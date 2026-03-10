import React, { useState } from 'react';
import { FiX, FiTrash2, FiPlus } from 'react-icons/fi';

const NodeEditorPanel = ({ node, onUpdate, onDelete }) => {
  const [formData, setFormData] = useState(node?.data || {});
  const [expandedSections, setExpandedSections] = useState({
    basics: true,
    skills: true,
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

  // Skills management
  const handleAddSkill = (skill) => {
    if (skill && skill.trim()) {
      const skills = formData?.skillsCovered || [];
      if (!skills.includes(skill.trim())) {
        handleChange('skillsCovered', [...skills, skill.trim()]);
      }
    }
  };

  const handleRemoveSkill = (skill) => {
    const skills = (formData?.skillsCovered || []).filter((s) => s !== skill);
    handleChange('skillsCovered', skills);
  };

  // Tags management
  const handleAddTag = (tag) => {
    if (tag && tag.trim()) {
      const tags = formData?.tags || [];
      if (!tags.includes(tag.trim())) {
        handleChange('tags', [...tags, tag.trim()]);
      }
    }
  };

  const handleRemoveTag = (tag) => {
    const tags = (formData?.tags || []).filter((t) => t !== tag);
    handleChange('tags', tags);
  };

  // Resources management
  const handleAddResource = (resource) => {
    if (resource && resource.trim()) {
      const resources = formData?.resources || [];
      if (!resources.includes(resource.trim())) {
        handleChange('resources', [...resources, resource.trim()]);
      }
    }
  };

  const handleRemoveResource = (resource) => {
    const resources = (formData?.resources || []).filter((r) => r !== resource);
    handleChange('resources', resources);
  };

  // Links management
  const handleAddLink = (link) => {
    if (link && link.trim()) {
      const links = formData?.links || [];
      if (!links.includes(link.trim())) {
        handleChange('links', [...links, link.trim()]);
      }
    }
  };

  const handleRemoveLink = (link) => {
    const links = (formData?.links || []).filter((l) => l !== link);
    handleChange('links', links);
  };

  return (
    <div className="absolute right-4 top-24 w-96 bg-gray-900 border-2 border-gray-700 rounded-lg shadow-2xl p-6 z-40 max-h-[80vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 sticky top-0 bg-gray-900 pb-4 border-b border-gray-700">
        <h2 className="text-white font-bold text-lg">Node Properties</h2>
        <button
          onClick={onDelete}
          className="text-red-400 hover:text-red-300 transition-colors"
          title="Delete node"
        >
          <FiTrash2 size={20} />
        </button>
      </div>

      {/* BASICS SECTION */}
      <div className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('basics')}
          className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
        >
          <span>📋 Basics</span>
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

            {/* Difficulty & Hours */}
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
          </div>
        )}
      </div>

      {/* SKILLS SECTION */}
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
                      handleAddSkill(e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
                <button
                  onClick={() => {
                    const input = document.getElementById('skillInput');
                    handleAddSkill(input.value);
                    input.value = '';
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
                      onClick={() => handleRemoveSkill(skill)}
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
                      handleAddTag(e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
                <button
                  onClick={() => {
                    const input = document.getElementById('tagInput');
                    handleAddTag(input.value);
                    input.value = '';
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
                      onClick={() => handleRemoveTag(tag)}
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

      {/* RESOURCES SECTION */}
      <div className="mb-4 border border-gray-700 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('resources')}
          className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
        >
          <span>📚 Resources & Links</span>
          <span>{expandedSections.resources ? '▼' : '▶'}</span>
        </button>

        {expandedSections.resources && (
          <div className="p-4 bg-gray-900 space-y-4 border-t border-gray-700">
            {/* Learning Resources */}
            <div>
              <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Learning Resources</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  id="resourceInput"
                  placeholder="Add resource URL"
                  className="flex-1 bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleAddResource(e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
                <button
                  onClick={() => {
                    const input = document.getElementById('resourceInput');
                    handleAddResource(input.value);
                    input.value = '';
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
                      onClick={() => handleRemoveResource(resource)}
                      className="text-gray-500 hover:text-white transition-colors flex-shrink-0"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <label className="block text-gray-400 text-xs font-semibold mb-2 uppercase">Related Links</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  id="linkInput"
                  placeholder="Add link"
                  className="flex-1 bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 text-sm"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleAddLink(e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
                <button
                  onClick={() => {
                    const input = document.getElementById('linkInput');
                    handleAddLink(input.value);
                    input.value = '';
                  }}
                  className="bg-pink-600 hover:bg-pink-700 text-white px-3 py-2 rounded transition-colors text-sm font-semibold"
                >
                  <FiPlus size={16} />
                </button>
              </div>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {(formData?.links || []).map((link, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-gray-800 p-2 rounded text-xs text-gray-300">
                    <span className="flex-1 break-all">{link}</span>
                    <button
                      onClick={() => handleRemoveLink(link)}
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

      {/* NOTES SECTION */}
      <div className="border border-gray-700 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection('notes')}
          className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold text-left flex justify-between items-center transition-colors"
        >
          <span>📝 Notes</span>
          <span>{expandedSections.notes ? '▼' : '▶'}</span>
        </button>

        {expandedSections.notes && (
          <div className="p-4 bg-gray-900 border-t border-gray-700">
            <textarea
              value={formData?.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="w-full bg-gray-800 text-white border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-blue-500 resize-none h-24 text-sm"
              placeholder="Add any personal notes or observations..."
            />
          </div>
        )}
      </div>

      {/* Delete Button */}
      <button
        onClick={onDelete}
        className="w-full mt-6 bg-red-900 hover:bg-red-800 text-red-200 py-2.5 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors text-sm"
      >
        <FiTrash2 size={16} />
        Delete Node
      </button>
    </div>
  );
};

export default NodeEditorPanel;
