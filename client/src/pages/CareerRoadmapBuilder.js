import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  FiPlus, FiEdit, FiTrash2, FiSave, FiX, FiPlay, FiPause, FiCheck,
  FiCalendar, FiTarget, FiBook, FiCode, FiAward, FiShare, FiDownload,
  FiZap, FiBarChart2, FiMap, FiGrid, FiList, FiChevronRight, FiChevronDown,
  FiClock, FiStar, FiLink, FiCopy, FiEye, FiSettings
} from 'react-icons/fi';
import jobAggregationAPI from '../services/jobAggregationAPI';
import '../styles/CareerRoadmapBuilder.css';

function CareerRoadmapBuilder() {
  const navigate = useNavigate();
  const { roadmapId } = useParams();

  // Core state
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // UI state
  const [activeView, setActiveView] = useState('timeline'); // timeline, mindmap, canvas, checklist
  const [editingStage, setEditingStage] = useState(null);
  const [showAISuggestions, setShowAISuggestions] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  // Custom roadmap creation
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);
  const [customRoadmapData, setCustomRoadmapData] = useState({
    jobRole: '',
    description: '',
    stages: []
  });

  // Progress tracking
  const [progress, setProgress] = useState({
    completedStages: 0,
    currentStage: 1,
    completionPercentage: 0,
    notes: {}
  });

  // AI assistance
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const [generatingAI, setGeneratingAI] = useState(false);

  // Timeline customization
  const [timelineConfig, setTimelineConfig] = useState({
    totalDuration: 12, // months
    startDate: new Date(),
    customStages: {}
  });

  useEffect(() => {
    if (roadmapId) {
      loadRoadmap();
    } else {
      setIsCreatingCustom(true);
      setLoading(false);
    }
  }, [roadmapId]);

  const loadRoadmap = async () => {
    try {
      setLoading(true);
      const data = await jobAggregationAPI.getRoadmapDetails(roadmapId);
      setRoadmap(data);

      // Load progress from roadmap data if available
      if (data && data.progressTracking) {
        setProgress(data.progressTracking);
      }
    } catch (error) {
      console.error('Error loading roadmap:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveCustomRoadmap = async () => {
    try {
      setSaving(true);
      const savedRoadmap = await jobAggregationAPI.createCustomRoadmap(customRoadmapData);
      setRoadmap(savedRoadmap);
      setIsCreatingCustom(false);
      navigate(`/career-roadmap/${savedRoadmap._id}`);
    } catch (error) {
      console.error('Error saving roadmap:', error);
    } finally {
      setSaving(false);
    }
  };

  const updateProgress = async (updates) => {
    try {
      const newProgress = { ...progress, ...updates };
      setProgress(newProgress);

      if (roadmapId) {
        await jobAggregationAPI.updateRoadmapProgress(roadmapId, newProgress);
      }
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  const generateAISuggestions = async () => {
    try {
      setGeneratingAI(true);
      const suggestions = await jobAggregationAPI.getAISuggestions(roadmapId);
      setAiSuggestions(suggestions);
      setShowAISuggestions(true);
    } catch (error) {
      console.error('Error getting AI suggestions:', error);
    } finally {
      setGeneratingAI(false);
    }
  };

  const exportRoadmap = async (format) => {
    try {
      const exportData = await jobAggregationAPI.exportRoadmap(roadmapId, format);

      // Handle different export formats
      if (format === 'json') {
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        downloadFile(blob, `${roadmap.jobRole}-roadmap.json`);
      } else if (format === 'markdown') {
        const blob = new Blob([exportData], { type: 'text/markdown' });
        downloadFile(blob, `${roadmap.jobRole}-roadmap.md`);
      } else if (format === 'csv') {
        const csvContent = exportData.map(row => row.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        downloadFile(blob, `${roadmap.jobRole}-roadmap.csv`);
      }

      setShowExportModal(false);
    } catch (error) {
      console.error('Error exporting roadmap:', error);
    }
  };

  const shareRoadmap = async () => {
    try {
      const result = await jobAggregationAPI.shareRoadmap(roadmapId);
      setShowShareModal(true);
      // Copy shareable link to clipboard
      navigator.clipboard.writeText(result.shareableLink);
    } catch (error) {
      console.error('Error sharing roadmap:', error);
    }
  };

  const downloadFile = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const addCustomStage = () => {
    const newStage = {
      stageNumber: customRoadmapData.stages.length + 1,
      stageName: '',
      description: '',
      duration: 4,
      skills: [],
      learningResources: [],
      projects: []
    };

    setCustomRoadmapData(prev => ({
      ...prev,
      stages: [...prev.stages, newStage]
    }));
  };

  const updateCustomStage = (index, field, value) => {
    setCustomRoadmapData(prev => ({
      ...prev,
      stages: prev.stages.map((stage, i) =>
        i === index ? { ...stage, [field]: value } : stage
      )
    }));
  };

  if (loading) {
    return (
      <div className="roadmap-builder loading">
        <div className="loading-spinner"></div>
        <p>Loading roadmap...</p>
      </div>
    );
  }

  const currentRoadmap = roadmap || customRoadmapData;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">
              {isCreatingCustom ? 'Create Custom Roadmap' : currentRoadmap.jobRole}
            </h1>
            <p className="text-base sm:text-lg text-secondary">
              {isCreatingCustom ? 'Build your personalized learning path' : currentRoadmap.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            {!isCreatingCustom && (
              <>
                <button
                  onClick={generateAISuggestions}
                  disabled={generatingAI}
                  className="px-4 py-2 rounded-button font-semibold text-accent border border-accent bg-accent-light hover:bg-cyan-100 transition-all disabled:opacity-50 flex items-center justify-center sm:justify-start gap-2"
                >
                  <FiZap size={18} />
                  <span className="hidden sm:inline">{generatingAI ? 'Generating...' : 'AI Suggestions'}</span>
                  <span className="sm:hidden">{generatingAI ? '...' : 'AI'}</span>
                </button>

                <button
                  onClick={() => setShowExportModal(true)}
                  className="px-4 py-2 rounded-button font-semibold text-primary border border-border bg-white hover:bg-surface-hover transition-all flex items-center justify-center sm:justify-start gap-2"
                >
                  <FiDownload size={18} />
                  <span className="hidden sm:inline">Export</span>
                </button>

                <button
                  onClick={shareRoadmap}
                  className="px-4 py-2 rounded-button font-semibold text-primary border border-border bg-white hover:bg-surface-hover transition-all flex items-center justify-center sm:justify-start gap-2"
                >
                  <FiShare size={18} />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </>
            )}

            {isCreatingCustom ? (
              <button
                onClick={saveCustomRoadmap}
                disabled={saving}
                className="px-4 py-2 rounded-button font-semibold text-white bg-primary hover:bg-black transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <FiSave size={18} />
                {saving ? 'Saving...' : 'Save Roadmap'}
              </button>
            ) : (
              <button
                onClick={() => setIsCreatingCustom(true)}
                className="px-4 py-2 rounded-button font-semibold text-primary border border-border bg-white hover:bg-surface-hover transition-all flex items-center justify-center gap-2"
              >
                <FiEdit size={18} />
                <span className="hidden sm:inline">Customize</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        {!isCreatingCustom && (
          <div className="progress-section">
            <div className="progress-info">
              <span>Progress: {progress.completionPercentage}%</span>
              <span>Stage {progress.currentStage} of {currentRoadmap.stages?.length || 0}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress.completionPercentage}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* View Toggle */}
      <div className="view-toggle">
        <button
          className={`view-btn ${activeView === 'timeline' ? 'active' : ''}`}
          onClick={() => setActiveView('timeline')}
        >
          <FiCalendar />
          Timeline
        </button>
        <button
          className={`view-btn ${activeView === 'mindmap' ? 'active' : ''}`}
          onClick={() => setActiveView('mindmap')}
        >
          <FiMap />
          Mind Map
        </button>
        <button
          className={`view-btn ${activeView === 'canvas' ? 'active' : ''}`}
          onClick={() => setActiveView('canvas')}
        >
          <FiGrid />
          Canvas
        </button>
        <button
          className={`view-btn ${activeView === 'checklist' ? 'active' : ''}`}
          onClick={() => setActiveView('checklist')}
        >
          <FiList />
          Checklist
        </button>
      </div>

      {/* Main Content */}
      <div className="roadmap-content">
        {activeView === 'timeline' && (
          <TimelineView
            roadmap={currentRoadmap}
            progress={progress}
            isEditing={isCreatingCustom}
            onUpdateProgress={updateProgress}
            onUpdateStage={updateCustomStage}
          />
        )}

        {activeView === 'mindmap' && (
          <MindMapView
            roadmap={currentRoadmap}
            progress={progress}
            onUpdateProgress={updateProgress}
          />
        )}

        {activeView === 'canvas' && (
          <CanvasView
            roadmap={currentRoadmap}
            progress={progress}
            onUpdateProgress={updateProgress}
          />
        )}

        {activeView === 'checklist' && (
          <ChecklistView
            roadmap={currentRoadmap}
            progress={progress}
            onUpdateProgress={updateProgress}
          />
        )}
      </div>

      {/* Custom Roadmap Creation Panel */}
      {isCreatingCustom && (
        <div className="custom-creation-panel">
          <div className="panel-header">
            <h3>Roadmap Details</h3>
            <button
              className="close-btn"
              onClick={() => setIsCreatingCustom(false)}
            >
              <FiX />
            </button>
          </div>

          <div className="form-group">
            <label>Job Role</label>
            <input
              type="text"
              value={customRoadmapData.jobRole}
              onChange={(e) => setCustomRoadmapData(prev => ({
                ...prev,
                jobRole: e.target.value
              }))}
              placeholder="e.g., Senior React Developer"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={customRoadmapData.description}
              onChange={(e) => setCustomRoadmapData(prev => ({
                ...prev,
                description: e.target.value
              }))}
              placeholder="Describe your learning goals..."
            />
          </div>

          <div className="stages-section">
            <div className="stages-header">
              <h4>Learning Stages</h4>
              <button className="add-stage-btn" onClick={addCustomStage}>
                <FiPlus />
                Add Stage
              </button>
            </div>

            <div className="stages-list">
              {customRoadmapData.stages.map((stage, index) => (
                <div key={index} className="stage-item">
                  <div className="stage-form">
                    <input
                      type="text"
                      placeholder="Stage name"
                      value={stage.stageName}
                      onChange={(e) => updateCustomStage(index, 'stageName', e.target.value)}
                    />
                    <input
                      type="number"
                      placeholder="Duration (weeks)"
                      value={stage.duration}
                      onChange={(e) => updateCustomStage(index, 'duration', parseInt(e.target.value))}
                    />
                    <textarea
                      placeholder="Description"
                      value={stage.description}
                      onChange={(e) => updateCustomStage(index, 'description', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* AI Suggestions Modal */}
      {showAISuggestions && aiSuggestions && (
        <div className="modal-overlay" onClick={() => setShowAISuggestions(false)}>
          <div className="modal-content ai-suggestions-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>AI Roadmap Suggestions</h3>
              <button className="close-btn" onClick={() => setShowAISuggestions(false)}>
                <FiX />
              </button>
            </div>

            <div className="suggestions-content">
              {aiSuggestions.missingSkills && (
                <div className="suggestion-section">
                  <h4>Missing Skills to Add</h4>
                  <div className="skills-list">
                    {aiSuggestions.missingSkills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              {aiSuggestions.recommendedProjects && (
                <div className="suggestion-section">
                  <h4>Recommended Projects</h4>
                  <div className="projects-list">
                    {aiSuggestions.recommendedProjects.map((project, index) => (
                      <div key={index} className="project-item">
                        <h5>{project.title}</h5>
                        <p>{project.description}</p>
                        <div className="tech-stack">
                          {project.technologies.map((tech, i) => (
                            <span key={i} className="tech-tag">{tech}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExportModal && (
        <div className="modal-overlay" onClick={() => setShowExportModal(false)}>
          <div className="modal-content export-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Export Roadmap</h3>
              <button className="close-btn" onClick={() => setShowExportModal(false)}>
                <FiX />
              </button>
            </div>

            <div className="export-options">
              <button
                className="export-option"
                onClick={() => exportRoadmap('pdf')}
              >
                <FiDownload />
                PDF Document
              </button>
              <button
                className="export-option"
                onClick={() => exportRoadmap('png')}
              >
                <FiDownload />
                PNG Image
              </button>
              <button
                className="export-option"
                onClick={() => exportRoadmap('markdown')}
              >
                <FiDownload />
                Markdown
              </button>
              <button
                className="export-option"
                onClick={() => exportRoadmap('json')}
              >
                <FiDownload />
                JSON Data
              </button>
              <button
                className="export-option"
                onClick={() => exportRoadmap('csv')}
              >
                <FiDownload />
                CSV Spreadsheet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="modal-overlay" onClick={() => setShowShareModal(false)}>
          <div className="modal-content share-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Share Roadmap</h3>
              <button className="close-btn" onClick={() => setShowShareModal(false)}>
                <FiX />
              </button>
            </div>

            <div className="share-content">
              <p>Roadmap link copied to clipboard!</p>
              <div className="share-actions">
                <button className="share-btn">
                  <FiLink />
                  Copy Link
                </button>
                <button className="share-btn">
                  <FiCopy />
                  Copy Embed Code
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Timeline View Component
function TimelineView({ roadmap, progress, isEditing, onUpdateProgress, onUpdateStage }) {
  const [expandedStages, setExpandedStages] = useState(new Set([1]));

  const toggleStage = (stageId) => {
    setExpandedStages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(stageId)) {
        newSet.delete(stageId);
      } else {
        newSet.add(stageId);
      }
      return newSet;
    });
  };

  const markStageComplete = (stageId) => {
    const newCompleted = Math.max(progress.completedStages, stageId);
    const newPercentage = Math.round((newCompleted / roadmap.stages.length) * 100);

    onUpdateProgress({
      completedStages: newCompleted,
      currentStage: Math.max(progress.currentStage, stageId + 1),
      completionPercentage: newPercentage
    });
  };

  return (
    <div className="timeline-view">
      {roadmap.stages?.map((stage, index) => (
        <div key={stage.stageNumber} className="timeline-stage">
          <div
            className={`stage-header ${progress.completedStages >= stage.stageNumber ? 'completed' : ''}`}
            onClick={() => toggleStage(stage.stageNumber)}
          >
            <div className="stage-info">
              <div className="stage-number">{stage.stageNumber}</div>
              <div className="stage-content">
                <h3>{stage.stageName}</h3>
                <div className="stage-meta">
                  <span className="duration">
                    <FiClock />
                    {stage.duration} weeks
                  </span>
                  {stage.skills && (
                    <span className="skills-count">
                      <FiTarget />
                      {stage.skills.length} skills
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="stage-actions">
              {progress.completedStages >= stage.stageNumber && (
                <FiCheck className="completed-icon" />
              )}
              <button
                className="complete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  markStageComplete(stage.stageNumber);
                }}
                disabled={progress.completedStages >= stage.stageNumber}
              >
                {progress.completedStages >= stage.stageNumber ? 'Completed' : 'Mark Complete'}
              </button>
              {expandedStages.has(stage.stageNumber) ? <FiChevronDown /> : <FiChevronRight />}
            </div>
          </div>

          {expandedStages.has(stage.stageNumber) && (
            <div className="stage-details">
              <p className="stage-description">{stage.description}</p>

              {stage.skills && stage.skills.length > 0 && (
                <div className="skills-section">
                  <h4>Skills to Learn</h4>
                  <div className="skills-list">
                    {stage.skills.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              {stage.projects && stage.projects.length > 0 && (
                <div className="projects-section">
                  <h4>Projects</h4>
                  <div className="projects-list">
                    {stage.projects.map((project, i) => (
                      <div key={i} className="project-item">
                        <h5>{project.title}</h5>
                        <p>{project.description}</p>
                        <div className="project-meta">
                          <span className="difficulty">{project.difficulty}</span>
                          <span className="duration">{project.estimatedHours}h</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {stage.learningResources && stage.learningResources.length > 0 && (
                <div className="resources-section">
                  <h4>Learning Resources</h4>
                  <div className="resources-list">
                    {stage.learningResources.map((resource, i) => (
                      <div key={i} className="resource-item">
                        <div className="resource-info">
                          <h5>{resource.title}</h5>
                          <p>{resource.provider} • {resource.estimatedHours}h • {resource.difficulty}</p>
                        </div>
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="resource-link"
                        >
                          <FiLink />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Mind Map View Component
function MindMapView({ roadmap, progress, onUpdateProgress }) {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <div className="mindmap-view">
      <div className="mindmap-container">
        <div className="mindmap-center">
          <div className="mindmap-node center-node">
            <h2>{roadmap.jobRole}</h2>
            <p>{roadmap.description}</p>
          </div>
        </div>

        <div className="mindmap-branches">
          {roadmap.stages?.map((stage, index) => (
            <div key={stage.stageNumber} className="mindmap-branch">
              <div className="branch-connector"></div>
              <div
                className={`mindmap-node stage-node ${progress.completedStages >= stage.stageNumber ? 'completed' : ''}`}
                onClick={() => setSelectedNode(selectedNode === index ? null : index)}
              >
                <h3>{stage.stageName}</h3>
                <div className="node-meta">
                  <span>{stage.duration} weeks</span>
                  <span>{stage.skills?.length || 0} skills</span>
                </div>

                {progress.completedStages >= stage.stageNumber && (
                  <FiCheck className="node-completed-icon" />
                )}
              </div>

              {selectedNode === index && (
                <div className="node-details">
                  <p>{stage.description}</p>
                  {stage.skills && (
                    <div className="node-skills">
                      {stage.skills.map((skill, i) => (
                        <span key={i} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Canvas View Component
function CanvasView({ roadmap, progress, onUpdateProgress }) {
  const canvasRef = useRef(null);
  const [draggedItem, setDraggedItem] = useState(null);
  const [items, setItems] = useState([]);

  // Initialize canvas items
  useEffect(() => {
    if (roadmap.stages) {
      const initialItems = roadmap.stages.map((stage, index) => ({
        id: `stage-${stage.stageNumber}`,
        type: 'stage',
        x: 100 + (index % 3) * 250,
        y: 100 + Math.floor(index / 3) * 200,
        data: stage
      }));
      setItems(initialItems);
    }
  }, [roadmap]);

  const handleMouseDown = (e, itemId) => {
    setDraggedItem(itemId);
  };

  const handleMouseMove = (e) => {
    if (!draggedItem) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setItems(prev => prev.map(item =>
      item.id === draggedItem
        ? { ...item, x, y }
        : item
    ));
  };

  const handleMouseUp = () => {
    setDraggedItem(null);
  };

  return (
    <div className="canvas-view">
      <div className="canvas-toolbar">
        <button className="canvas-tool">
          <FiPlus />
          Add Note
        </button>
        <button className="canvas-tool">
          <FiLink />
          Connect Items
        </button>
        <button className="canvas-tool">
          <FiSettings />
          Settings
        </button>
      </div>

      <div
        className="canvas-area"
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {items.map(item => (
          <div
            key={item.id}
            className={`canvas-item ${item.type} ${progress.completedStages >= item.data.stageNumber ? 'completed' : ''}`}
            style={{
              left: item.x,
              top: item.y,
              cursor: draggedItem === item.id ? 'grabbing' : 'grab'
            }}
            onMouseDown={(e) => handleMouseDown(e, item.id)}
          >
            <div className="item-header">
              <h4>{item.data.stageName}</h4>
              {progress.completedStages >= item.data.stageNumber && (
                <FiCheck className="item-completed-icon" />
              )}
            </div>
            <div className="item-content">
              <p>{item.data.description}</p>
              <div className="item-meta">
                <span>{item.data.duration} weeks</span>
                <span>{item.data.skills?.length || 0} skills</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Checklist View Component
function ChecklistView({ roadmap, progress, onUpdateProgress }) {
  const [checklistItems, setChecklistItems] = useState([]);

  useEffect(() => {
    if (roadmap.stages) {
      const items = [];
      roadmap.stages.forEach(stage => {
        // Add stage completion
        items.push({
          id: `stage-${stage.stageNumber}`,
          type: 'stage',
          title: `Complete ${stage.stageName}`,
          completed: progress.completedStages >= stage.stageNumber,
          stageNumber: stage.stageNumber
        });

        // Add skill learning
        stage.skills?.forEach(skill => {
          items.push({
            id: `skill-${stage.stageNumber}-${skill}`,
            type: 'skill',
            title: `Learn ${skill}`,
            completed: false, // This would be tracked separately
            stageNumber: stage.stageNumber
          });
        });

        // Add projects
        stage.projects?.forEach(project => {
          items.push({
            id: `project-${stage.stageNumber}-${project.title}`,
            type: 'project',
            title: `Complete ${project.title}`,
            completed: false, // This would be tracked separately
            stageNumber: stage.stageNumber
          });
        });
      });
      setChecklistItems(items);
    }
  }, [roadmap, progress]);

  const toggleItem = (itemId) => {
    setChecklistItems(prev => prev.map(item =>
      item.id === itemId
        ? { ...item, completed: !item.completed }
        : item
    ));

    // Update progress if it's a stage completion
    const item = checklistItems.find(i => i.id === itemId);
    if (item?.type === 'stage' && !item.completed) {
      const newCompleted = Math.max(progress.completedStages, item.stageNumber);
      const newPercentage = Math.round((newCompleted / roadmap.stages.length) * 100);

      onUpdateProgress({
        completedStages: newCompleted,
        currentStage: Math.max(progress.currentStage, item.stageNumber + 1),
        completionPercentage: newPercentage
      });
    }
  };

  const completedCount = checklistItems.filter(item => item.completed).length;
  const totalCount = checklistItems.length;

  return (
    <div className="checklist-view">
      <div className="checklist-header">
        <h3>Learning Checklist</h3>
        <div className="checklist-progress">
          <span>{completedCount} of {totalCount} completed</span>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="checklist-items">
        {checklistItems.map(item => (
          <div key={item.id} className="checklist-item">
            <label className="item-label">
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleItem(item.id)}
              />
              <span className="checkmark"></span>
              <div className="item-content">
                <span className={`item-title ${item.completed ? 'completed' : ''}`}>
                  {item.title}
                </span>
                <span className="item-type">{item.type}</span>
              </div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CareerRoadmapBuilder;
