import React, { useState } from 'react';
import { FiX, FiDownload } from 'react-icons/fi';
import { ROADMAP_TEMPLATES, templateToCanvasNodes } from '../data/roadmapTemplates';

const TemplateSelector = ({ onSelectTemplate, onClose }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const templates = Object.values(ROADMAP_TEMPLATES);

  const handleLoadTemplate = (template) => {
    const { nodes, edges } = templateToCanvasNodes(template);
    onSelectTemplate({ ...template, nodes, edges });
    onClose();
  };

  if (selectedTemplate) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
        <div className="bg-gray-900 rounded-xl border border-gray-700 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-700 bg-gray-900">
            <button
              onClick={() => setSelectedTemplate(null)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ← Back
            </button>
            <h2 className="text-xl font-bold text-white flex-1 ml-4">{selectedTemplate.title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FiX size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <p className="text-gray-300 mb-6">{selectedTemplate.description}</p>

            {/* Stages */}
            <div className="space-y-4">
              {selectedTemplate.stages.map((stage, idx) => (
                <div key={idx} className="border border-gray-700 rounded-lg p-4 bg-gray-800 bg-opacity-50">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-white text-lg">{stage.name}</h3>
                      <p className="text-gray-400 text-sm">Duration: {stage.duration}</p>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {stage.skills.map((skill, skillIdx) => (
                      <span
                        key={skillIdx}
                        className="bg-blue-900 text-blue-200 text-xs px-2.5 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Learning items */}
                  <div className="space-y-2">
                    {stage.nodes.map((node, nodeIdx) => (
                      <div key={nodeIdx} className="bg-gray-700 bg-opacity-50 p-3 rounded">
                        <p className="text-white font-semibold">{node.title}</p>
                        <p className="text-gray-400 text-sm">{node.description}</p>
                        <p className="text-gray-500 text-xs mt-1">{node.hours} hours</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Load Button */}
            <button
              onClick={() => handleLoadTemplate(selectedTemplate)}
              className="w-full mt-6 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <FiDownload size={18} />
              Load This Roadmap
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-xl border border-gray-700 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-700 bg-gray-900">
          <h2 className="text-2xl font-bold text-white">Choose a Roadmap Template</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Template Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template)}
              className="border border-gray-700 rounded-lg p-4 bg-gray-800 bg-opacity-50 hover:bg-gray-800 hover:border-blue-500 transition-all text-left group"
            >
              <div className="text-4xl mb-2">{template.icon}</div>
              <h3 className="font-bold text-white text-lg group-hover:text-blue-400 transition-colors">
                {template.title}
              </h3>
              <p className="text-gray-400 text-sm mt-2 line-clamp-2">{template.description}</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">
                  {template.stages.length} stages
                </span>
                <span className="text-xs text-gray-500">
                  {template.stages.reduce((sum, s) => sum + s.nodes.length, 0)} topics
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TemplateSelector;
