import React, { useState, useEffect } from 'react';
import {
  FiX, FiPlus, FiTrash2, FiSave, FiLink2Icon, FiBook, FiAward,
  FiTrendingUp, FiClock, FiTarget, FiFileText
} from 'react-icons/fi';
import '../styles/NodeEditorPanel.css';

function NodeEditorPanel({ node, onSave, onClose, readOnly = false }) {
  const [editedNode, setEditedNode] = useState(node || {});
  const [activeTab, setActiveTab] = useState('basic');
  const [hasChanges, setHasChanges] = useState(false);

  const handleFieldChange = (field, value) => {
    setEditedNode(prev => ({
      ...prev,
      [field]: value
    }));
    setHasChanges(true);
  };

  const handleArrayFieldChange = (field, index, value) => {
    setEditedNode(prev => {
      const arr = [...(prev[field] || [])];
      arr[index] = value;
      return { ...prev, [field]: arr };
    });
    setHasChanges(true);
  };

  const handleAddArrayItem = (field) => {
    setEditedNode(prev => ({
      ...prev,
      [field]: [...(prev[field] || []), '']
    }));
    setHasChanges(true);
  };

  const handleRemoveArrayItem = (field, index) => {
    setEditedNode(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSave(editedNode);
    setHasChanges(false);
  };

  return (
    <div className="node-editor-panel">
      {/* Header */}
      <div className="panel-header">
        <h2>Node Editor</h2>
        <button className="close-btn" onClick={onClose}>
          <FiX />
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="panel-tabs">
        <button
          className={`tab-btn ${activeTab === 'basic' ? 'active' : ''}`}
          onClick={() => setActiveTab('basic')}
        >
          Basic Info
        </button>
        <button
          className={`tab-btn ${activeTab === 'resources' ? 'active' : ''}`}
          onClick={() => setActiveTab('resources')}
        >
          Resources
        </button>
        <button
          className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
          onClick={() => setActiveTab('projects')}
        >
          Projects
        </button>
        <button
          className={`tab-btn ${activeTab === 'interview' ? 'active' : ''}`}
          onClick={() => setActiveTab('interview')}
        >
          Interview
        </button>
        <button
          className={`tab-btn ${activeTab === 'advanced' ? 'active' : ''}`}
          onClick={() => setActiveTab('advanced')}
        >
          Advanced
        </button>
      </div>

      {/* Panel Content */}
      <div className="panel-content">
        {/* BASIC INFO TAB */}
        {activeTab === 'basic' && (
          <div className="tab-content">
            <div className="form-group">
              <label>Node Title *</label>
              <input
                type="text"
                value={editedNode.title || ''}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                placeholder="e.g., Advanced React"
                disabled={readOnly}
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={editedNode.description || ''}
                onChange={(e) => handleFieldChange('description', e.target.value)}
                placeholder="Detailed explanation of what will be learned..."
                rows="4"
                disabled={readOnly}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Difficulty Level</label>
                <select
                  value={editedNode.difficulty || 'beginner'}
                  onChange={(e) => handleFieldChange('difficulty', e.target.value)}
                  disabled={readOnly}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </select>
              </div>

              <div className="form-group">
                <label>Estimated Hours</label>
                <input
                  type="number"
                  value={editedNode.estimatedHours || 10}
                  onChange={(e) => handleFieldChange('estimatedHours', parseInt(e.target.value))}
                  min="1"
                  disabled={readOnly}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Node Type</label>
              <select
                value={editedNode.nodeType || 'skill'}
                onChange={(e) => handleFieldChange('nodeType', e.target.value)}
                disabled={readOnly}
              >
                <option value="skill">Skill</option>
                <option value="stage">Stage</option>
                <option value="project">Project</option>
                <option value="milestone">Milestone</option>
                <option value="review">Code Review</option>
              </select>
            </div>

            {/* Skills Covered */}
            <div className="form-group">
              <div className="label-with-action">
                <label>Skills Covered</label>
                {!readOnly && (
                  <button
                    className="add-btn"
                    onClick={() => handleAddArrayItem('skillsCovered')}
                    title="Add Skill"
                  >
                    <FiPlus /> Add
                  </button>
                )}
              </div>
              <div className="array-items">
                {(editedNode.skillsCovered || []).map((skill, idx) => (
                  <div key={idx} className="array-item">
                    <input
                      type="text"
                      value={skill}
                      onChange={(e) => handleArrayFieldChange('skillsCovered', idx, e.target.value)}
                      placeholder="e.g., State Management"
                      disabled={readOnly}
                    />
                    {!readOnly && (
                      <button
                        className="remove-btn"
                        onClick={() => handleRemoveArrayItem('skillsCovered', idx)}
                      >
                        <FiTrash2 />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="form-group">
              <div className="label-with-action">
                <label>Technologies & Frameworks</label>
                {!readOnly && (
                  <button
                    className="add-btn"
                    onClick={() => handleAddArrayItem('technologies')}
                  >
                    <FiPlus /> Add
                  </button>
                )}
              </div>
              <div className="array-items">
                {(editedNode.technologies || []).map((tech, idx) => (
                  <div key={idx} className="array-item">
                    <input
                      type="text"
                      value={tech}
                      onChange={(e) => handleArrayFieldChange('technologies', idx, e.target.value)}
                      placeholder="e.g., React, Redux"
                      disabled={readOnly}
                    />
                    {!readOnly && (
                      <button
                        className="remove-btn"
                        onClick={() => handleRemoveArrayItem('technologies', idx)}
                      >
                        <FiTrash2 />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RESOURCES TAB */}
        {activeTab === 'resources' && (
          <div className="tab-content">
            <div className="label-with-action">
              <label>Learning Resources</label>
              {!readOnly && (
                <button
                  className="add-btn"
                  onClick={() => {
                    setEditedNode(prev => ({
                      ...prev,
                      learningResources: [
                        ...(prev.learningResources || []),
                        { title: '', type: 'article', url: '', provider: '', estimatedHours: 1 }
                      ]
                    }));
                    setHasChanges(true);
                  }}
                >
                  <FiPlus /> Add Resource
                </button>
              )}
            </div>

            <div className="resources-list">
              {(editedNode.learningResources || []).map((resource, idx) => (
                <div key={idx} className="resource-item">
                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      value={resource.title || ''}
                      onChange={(e) => {
                        const updated = [...(editedNode.learningResources || [])];
                        updated[idx] = { ...updated[idx], title: e.target.value };
                        setEditedNode(prev => ({ ...prev, learningResources: updated }));
                        setHasChanges(true);
                      }}
                      disabled={readOnly}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Type</label>
                      <select
                        value={resource.type || 'article'}
                        onChange={(e) => {
                          const updated = [...(editedNode.learningResources || [])];
                          updated[idx] = { ...updated[idx], type: e.target.value };
                          setEditedNode(prev => ({ ...prev, learningResources: updated }));
                          setHasChanges(true);
                        }}
                        disabled={readOnly}
                      >
                        <option value="video">Video</option>
                        <option value="article">Article</option>
                        <option value="documentation">Documentation</option>
                        <option value="course">Course</option>
                        <option value="book">Book</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Hours</label>
                      <input
                        type="number"
                        value={resource.estimatedHours || 1}
                        onChange={(e) => {
                          const updated = [...(editedNode.learningResources || [])];
                          updated[idx] = { ...updated[idx], estimatedHours: parseInt(e.target.value) };
                          setEditedNode(prev => ({ ...prev, learningResources: updated }));
                          setHasChanges(true);
                        }}
                        min="0.5"
                        disabled={readOnly}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>URL</label>
                    <input
                      type="url"
                      value={resource.url || ''}
                      onChange={(e) => {
                        const updated = [...(editedNode.learningResources || [])];
                        updated[idx] = { ...updated[idx], url: e.target.value };
                        setEditedNode(prev => ({ ...prev, learningResources: updated }));
                        setHasChanges(true);
                      }}
                      placeholder="https://..."
                      disabled={readOnly}
                    />
                  </div>

                  {!readOnly && (
                    <button
                      className="remove-btn full-width"
                      onClick={() => {
                        const updated = editedNode.learningResources.filter((_, i) => i !== idx);
                        setEditedNode(prev => ({ ...prev, learningResources: updated }));
                        setHasChanges(true);
                      }}
                    >
                      <FiTrash2 /> Remove Resource
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="tab-content">
            <div className="label-with-action">
              <label>Projects to Build</label>
              {!readOnly && (
                <button
                  className="add-btn"
                  onClick={() => {
                    setEditedNode(prev => ({
                      ...prev,
                      projects: [
                        ...(prev.projects || []),
                        { title: '', description: '', difficulty: 'intermediate', technologies: [], estimatedHours: 10 }
                      ]
                    }));
                    setHasChanges(true);
                  }}
                >
                  <FiPlus /> Add Project
                </button>
              )}
            </div>

            <div className="projects-list">
              {(editedNode.projects || []).map((project, idx) => (
                <div key={idx} className="project-item">
                  <div className="form-group">
                    <label>Project Title</label>
                    <input
                      type="text"
                      value={project.title || ''}
                      onChange={(e) => {
                        const updated = [...(editedNode.projects || [])];
                        updated[idx] = { ...updated[idx], title: e.target.value };
                        setEditedNode(prev => ({ ...prev, projects: updated }));
                        setHasChanges(true);
                      }}
                      placeholder="e.g., Build a Scalable Dashboard"
                      disabled={readOnly}
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={project.description || ''}
                      onChange={(e) => {
                        const updated = [...(editedNode.projects || [])];
                        updated[idx] = { ...updated[idx], description: e.target.value };
                        setEditedNode(prev => ({ ...prev, projects: updated }));
                        setHasChanges(true);
                      }}
                      placeholder="Project goals and requirements..."
                      rows="3"
                      disabled={readOnly}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Difficulty</label>
                      <select
                        value={project.difficulty || 'intermediate'}
                        onChange={(e) => {
                          const updated = [...(editedNode.projects || [])];
                          updated[idx] = { ...updated[idx], difficulty: e.target.value };
                          setEditedNode(prev => ({ ...prev, projects: updated }));
                          setHasChanges(true);
                        }}
                        disabled={readOnly}
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Hours</label>
                      <input
                        type="number"
                        value={project.estimatedHours || 10}
                        onChange={(e) => {
                          const updated = [...(editedNode.projects || [])];
                          updated[idx] = { ...updated[idx], estimatedHours: parseInt(e.target.value) };
                          setEditedNode(prev => ({ ...prev, projects: updated }));
                          setHasChanges(true);
                        }}
                        min="1"
                        disabled={readOnly}
                      />
                    </div>
                  </div>

                  {!readOnly && (
                    <button
                      className="remove-btn full-width"
                      onClick={() => {
                        const updated = editedNode.projects.filter((_, i) => i !== idx);
                        setEditedNode(prev => ({ ...prev, projects: updated }));
                        setHasChanges(true);
                      }}
                    >
                      <FiTrash2 /> Remove Project
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INTERVIEW TAB */}
        {activeTab === 'interview' && (
          <div className="tab-content">
            <div className="label-with-action">
              <label>Interview Topics</label>
              {!readOnly && (
                <button
                  className="add-btn"
                  onClick={() => handleAddArrayItem('interviewTopics')}
                >
                  <FiPlus /> Add Topic
                </button>
              )}
            </div>

            <div className="array-items">
              {(editedNode.interviewTopics || []).map((topic, idx) => (
                <div key={idx} className="array-item">
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => handleArrayFieldChange('interviewTopics', idx, e.target.value)}
                    placeholder="e.g., How does Redux work?"
                    disabled={readOnly}
                  />
                  {!readOnly && (
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveArrayItem('interviewTopics', idx)}
                    >
                      <FiTrash2 />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="label-with-action" style={{ marginTop: '20px' }}>
              <label>Common Questions</label>
              {!readOnly && (
                <button
                  className="add-btn"
                  onClick={() => {
                    setEditedNode(prev => ({
                      ...prev,
                      commonQuestions: [
                        ...(prev.commonQuestions || []),
                        { question: '', answer: '', difficulty: 'intermediate' }
                      ]
                    }));
                    setHasChanges(true);
                  }}
                >
                  <FiPlus /> Add Q&A
                </button>
              )}
            </div>

            <div className="qa-list">
              {(editedNode.commonQuestions || []).map((qa, idx) => (
                <div key={idx} className="qa-item">
                  <div className="form-group">
                    <label>Question</label>
                    <textarea
                      value={qa.question || ''}
                      onChange={(e) => {
                        const updated = [...(editedNode.commonQuestions || [])];
                        updated[idx] = { ...updated[idx], question: e.target.value };
                        setEditedNode(prev => ({ ...prev, commonQuestions: updated }));
                        setHasChanges(true);
                      }}
                      placeholder="Interview question..."
                      rows="2"
                      disabled={readOnly}
                    />
                  </div>

                  <div className="form-group">
                    <label>Answer</label>
                    <textarea
                      value={qa.answer || ''}
                      onChange={(e) => {
                        const updated = [...(editedNode.commonQuestions || [])];
                        updated[idx] = { ...updated[idx], answer: e.target.value };
                        setEditedNode(prev => ({ ...prev, commonQuestions: updated }));
                        setHasChanges(true);
                      }}
                      placeholder="Suggested answer..."
                      rows="3"
                      disabled={readOnly}
                    />
                  </div>

                  {!readOnly && (
                    <button
                      className="remove-btn full-width"
                      onClick={() => {
                        const updated = editedNode.commonQuestions.filter((_, i) => i !== idx);
                        setEditedNode(prev => ({ ...prev, commonQuestions: updated }));
                        setHasChanges(true);
                      }}
                    >
                      <FiTrash2 /> Remove Q&A
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADVANCED TAB */}
        {activeTab === 'advanced' && (
          <div className="tab-content">
            <div className="form-group">
              <label>Learning Tips</label>
              {!readOnly && (
                <button
                  className="add-btn"
                  onClick={() => handleAddArrayItem('learningTips')}
                >
                  <FiPlus /> Add Tip
                </button>
              )}
              <div className="array-items">
                {(editedNode.learningTips || []).map((tip, idx) => (
                  <div key={idx} className="array-item">
                    <input
                      type="text"
                      value={tip}
                      onChange={(e) => handleArrayFieldChange('learningTips', idx, e.target.value)}
                      placeholder="e.g., Practice daily for best results"
                      disabled={readOnly}
                    />
                    {!readOnly && (
                      <button
                        className="remove-btn"
                        onClick={() => handleRemoveArrayItem('learningTips', idx)}
                      >
                        <FiTrash2 />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Common Mistakes</label>
              {!readOnly && (
                <button
                  className="add-btn"
                  onClick={() => handleAddArrayItem('commonMistakes')}
                >
                  <FiPlus /> Add Mistake
                </button>
              )}
              <div className="array-items">
                {(editedNode.commonMistakes || []).map((mistake, idx) => (
                  <div key={idx} className="array-item">
                    <input
                      type="text"
                      value={mistake}
                      onChange={(e) => handleArrayFieldChange('commonMistakes', idx, e.target.value)}
                      placeholder="Common mistake to avoid..."
                      disabled={readOnly}
                    />
                    {!readOnly && (
                      <button
                        className="remove-btn"
                        onClick={() => handleRemoveArrayItem('commonMistakes', idx)}
                      >
                        <FiTrash2 />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={editedNode.notes || ''}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                placeholder="Additional notes..."
                rows="4"
                disabled={readOnly}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Node Color</label>
                <input
                  type="color"
                  value={editedNode.color || '#ffffff'}
                  onChange={(e) => handleFieldChange('color', e.target.value)}
                  disabled={readOnly}
                />
              </div>

              <div className="form-group">
                <label>Border Color</label>
                <input
                  type="color"
                  value={editedNode.borderColor || '#000000'}
                  onChange={(e) => handleFieldChange('borderColor', e.target.value)}
                  disabled={readOnly}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {!readOnly && (
        <div className="panel-footer">
          <button
            className="btn btn-secondary"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className={`btn btn-primary ${!hasChanges ? 'disabled' : ''}`}
            onClick={handleSave}
            disabled={!hasChanges}
          >
            <FiSave /> Save Changes
          </button>
        </div>
      )}
    </div>
  );
}

export default NodeEditorPanel;
