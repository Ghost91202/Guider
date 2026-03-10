import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiSave, FiDownload, FiLayout, FiChevronDown } from 'react-icons/fi';
import CanvasEditor from '../components/CanvasEditor';
import TemplateSelector from '../components/TemplateSelector';
import { useCanvasStore } from '../store/canvasStore';
import jobAggregationAPI from '../services/jobAggregationAPI';
import { exportAsJSON, exportAsHTML, generateSummary } from '../utils/canvasExport';

function AdvancedCareerRoadmapBuilder() {
  const navigate = useNavigate();
  const { roadmapId } = useParams();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const exportMenuRef = useRef(null);

  const { getCanvasState, loadRoadmap } = useCanvasStore();

  // Auth check
  useEffect(() => {
    if (!token || !user._id) {
      navigate('/login');
      return;
    }
    loadRoadmapData();
  }, [roadmapId, token, user._id, navigate]);

  const loadRoadmapData = async () => {
    try {
      setLoading(true);
      if (roadmapId) {
        try {
          const data = await jobAggregationAPI.getRoadmapDetails(roadmapId);
          setRoadmap(data);
        } catch (err) {
          console.warn('Could not load roadmap from API, using default:', err);
          setRoadmap({
            id: roadmapId,
            title: 'Career Roadmap',
            description: '',
            nodes: [],
            edges: [],
          });
        }
      } else {
        // Create new roadmap
        setRoadmap({
          id: null,
          title: 'New Career Roadmap',
          description: '',
          nodes: [],
          edges: [],
        });
      }
    } catch (error) {
      console.error('Error loading roadmap:', error);
      setRoadmap({
        id: null,
        title: 'New Career Roadmap',
        description: '',
        nodes: [],
        edges: [],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoadTemplate = (template) => {
    // Update roadmap with template
    const updatedRoadmap = {
      ...roadmap,
      title: template.title,
      description: template.description,
      nodes: template.nodes,
      edges: template.edges,
    };
    setRoadmap(updatedRoadmap);
    loadRoadmap(template.nodes, template.edges);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const { nodes: canvasNodes, edges: canvasEdges } = getCanvasState();

      const roadmapData = {
        title: roadmap?.title || 'Career Roadmap',
        description: roadmap?.description || '',
        nodes: canvasNodes,
        edges: canvasEdges,
      };

      if (roadmapId) {
        try {
          await jobAggregationAPI.updateRoadmap(roadmapId, roadmapData);
        } catch (err) {
          console.warn('Could not save to API:', err);
        }
      } else {
        try {
          const created = await jobAggregationAPI.createRoadmap(roadmapData);
          navigate(`/advanced-career-roadmap-builder/${created.id}`);
        } catch (err) {
          console.warn('Could not create roadmap via API:', err);
        }
      }

      alert('Roadmap saved successfully!');
    } catch (error) {
      console.error('Error saving roadmap:', error);
      alert('Error saving roadmap');
    } finally {
      setSaving(false);
    }
  };

  const handleExport = (format) => {
    const { nodes: canvasNodes, edges: canvasEdges } = getCanvasState();
    const title = roadmap?.title || 'Career Roadmap';

    switch (format) {
      case 'json':
        exportAsJSON(canvasNodes, canvasEdges, title);
        break;
      case 'html':
        exportAsHTML(canvasNodes, canvasEdges, title);
        break;
      case 'summary':
        const summary = generateSummary(canvasNodes, canvasEdges);
        console.log('Roadmap Summary:', summary);
        alert(`
Roadmap: ${title}
Total Nodes: ${summary.totalNodes}
Total Connections: ${summary.totalEdges}
Estimated Learning Hours: ${summary.totalHours}
Unique Skills: ${summary.uniqueSkills}

Node Types: ${Object.entries(summary.nodeTypes)
          .map(([type, count]) => `${type}: ${count}`)
          .join(', ')}
        `);
        break;
      default:
        break;
    }

    setShowExportMenu(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target)) {
        setShowExportMenu(false);
      }
    };

    if (showExportMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showExportMenu]);

  if (loading) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-black">
        <p className="text-white">Loading roadmap...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={() => navigate('/career')}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
            title="Back to Career Intelligence"
          >
            <FiArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">{roadmap?.title || 'Career Roadmap'}</h1>
            <p className="text-sm text-gray-500">Infinite Canvas - Build your learning path</p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap justify-end">
          <button
            onClick={() => setShowTemplateSelector(true)}
            className="px-4 py-2 bg-purple-900 hover:bg-purple-800 text-white rounded-lg transition-colors flex items-center gap-2 text-sm"
            title="Load a template"
          >
            <FiLayout size={16} />
            Templates
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors flex items-center gap-2 text-sm"
              ref={exportMenuRef}
            >
              <FiDownload size={16} />
              Export
              <FiChevronDown size={14} />
            </button>

            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50">
                <button
                  onClick={() => handleExport('json')}
                  className="block w-full text-left px-4 py-2 text-white hover:bg-gray-700 transition-colors first:rounded-t-lg"
                >
                  📄 JSON (Data)
                </button>
                <button
                  onClick={() => handleExport('html')}
                  className="block w-full text-left px-4 py-2 text-white hover:bg-gray-700 transition-colors"
                >
                  🌐 HTML (Print to PDF)
                </button>
                <button
                  onClick={() => handleExport('summary')}
                  className="block w-full text-left px-4 py-2 text-white hover:bg-gray-700 transition-colors last:rounded-b-lg"
                >
                  📊 Summary
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 bg-white hover:bg-gray-100 text-black font-semibold rounded-lg transition-colors flex items-center gap-2 text-sm disabled:opacity-50"
          >
            <FiSave size={16} />
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 w-full">
        <CanvasEditor onSave={handleSave} roadmapData={roadmap} />
      </div>

      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <TemplateSelector
          onSelectTemplate={handleLoadTemplate}
          onClose={() => setShowTemplateSelector(false)}
        />
      )}
    </div>
  );
}

export default AdvancedCareerRoadmapBuilder;
