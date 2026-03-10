// Job Aggregation + Career Intelligence API Service
// Handles all frontend calls to job aggregation and AI recommendation system

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/jobs-aggregation';

const jobAggregationAPI = {
  // ==================== JOB SEARCH ====================

  // Search jobs with filters
  async searchJobs(filters = {}) {
    try {
      const params = new URLSearchParams();

      if (filters.keyword) params.append('keyword', filters.keyword);
      if (filters.location) params.append('location', filters.location);
      if (filters.jobType) params.append('jobType', filters.jobType);
      if (filters.skills) {
        if (Array.isArray(filters.skills)) {
          filters.skills.forEach(skill => params.append('skills', skill));
        } else {
          params.append('skills', filters.skills);
        }
      }
      if (filters.experience) params.append('experience', filters.experience);
      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit || 20);

      const response = await axios.get(`${API_BASE_URL}/jobs?${params.toString()}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });

      return response.data;
    } catch (error) {
      console.error('Error searching jobs:', error);
      return { jobs: [], total: 0, page: 1, limit: 20, pages: 0 };
    }
  },

  // Get single job details
  async getJobDetails(jobId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/jobs/${jobId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching job details:', error);
      return null;
    }
  },

  // Get recommended jobs
  async getRecommendedJobs(limit = 10) {
    try {
      const response = await axios.get(`${API_BASE_URL}/jobs/recommended?limit=${limit}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching recommended jobs:', error);
      return { jobs: [], total: 0 };
    }
  },

  // Apply for a job
  async applyForJob(jobId, coverLetter = '') {
    try {
      const response = await axios.post(
        `http://localhost:5000/api/applications/${jobId}/apply`,
        { coverLetter },
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error applying for job:', error);
      throw error;
    }
  },

  // ==================== CAREER ROADMAPS ====================

  // Get all career roadmaps
  async getRoadmaps(filters = {}) {
    try {
      const params = new URLSearchParams();

      if (filters.jobRole) params.append('jobRole', filters.jobRole);
      if (filters.keyword) params.append('keyword', filters.keyword);
      if (filters.page) params.append('page', filters.page || 1);
      if (filters.limit) params.append('limit', filters.limit || 20);

      const response = await axios.get(`${API_BASE_URL}/roadmaps?${params.toString()}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching roadmaps:', error);
      return { roadmaps: [], total: 0, page: 1, limit: 20 };
    }
  },

  // Get single roadmap
  async getRoadmapDetails(roadmapId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/roadmaps/${roadmapId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching roadmap:', error);
      return null;
    }
  },

  // Get roadmap for specific job
  async getRoadmapForJob(jobId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/jobs/${jobId}/roadmap`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching job roadmap:', error);
      return null;
    }
  },

  // Create custom roadmap
  async createCustomRoadmap(roadmapData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/roadmaps/custom`, roadmapData, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data.roadmap;
    } catch (error) {
      console.error('Error creating custom roadmap:', error);
      throw error;
    }
  },

  // Update custom roadmap
  async updateCustomRoadmap(roadmapId, updates) {
    try {
      const response = await axios.put(`${API_BASE_URL}/roadmaps/custom/${roadmapId}`, updates, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data.roadmap;
    } catch (error) {
      console.error('Error updating custom roadmap:', error);
      throw error;
    }
  },

  // Duplicate roadmap template
  async duplicateRoadmap(roadmapId) {
    try {
      const response = await axios.post(`${API_BASE_URL}/roadmaps/${roadmapId}/duplicate`, {}, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data.roadmap;
    } catch (error) {
      console.error('Error duplicating roadmap:', error);
      throw error;
    }
  },

  // Update roadmap progress
  async updateRoadmapProgress(roadmapId, progressData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/roadmaps/${roadmapId}/progress`, progressData, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error updating progress:', error);
      throw error;
    }
  },

  // Get user's custom roadmaps
  async getUserCustomRoadmaps() {
    try {
      const response = await axios.get(`${API_BASE_URL}/roadmaps/custom`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data.roadmaps;
    } catch (error) {
      console.error('Error fetching user roadmaps:', error);
      return [];
    }
  },

  // Generate AI roadmap
  async generateAIRoadmap(jobRole, experience, skills, preferences) {
    try {
      const response = await axios.post(`${API_BASE_URL}/roadmaps/ai-generate`, {
        jobRole,
        experience,
        skills,
        preferences
      }, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data.roadmap;
    } catch (error) {
      console.error('Error generating AI roadmap:', error);
      throw error;
    }
  },

  // Get AI suggestions for roadmap
  async getAISuggestions(roadmapId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/roadmaps/${roadmapId}/ai-suggestions`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data.suggestions;
    } catch (error) {
      console.error('Error getting AI suggestions:', error);
      throw error;
    }
  },

  // Export roadmap
  async exportRoadmap(roadmapId, format) {
    try {
      const response = await axios.post(`${API_BASE_URL}/roadmaps/${roadmapId}/export`, { format }, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data.exportData;
    } catch (error) {
      console.error('Error exporting roadmap:', error);
      throw error;
    }
  },

  // Share roadmap
  async shareRoadmap(roadmapId) {
    try {
      const response = await axios.post(`${API_BASE_URL}/roadmaps/${roadmapId}/share`, {}, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error sharing roadmap:', error);
      throw error;
    }
  },

  // Get shared roadmap
  async getSharedRoadmap(publicId) {
    try {
      const response = await axios.get(`${API_BASE_URL}/shared-roadmaps/${publicId}`);
      return response.data.roadmap;
    } catch (error) {
      console.error('Error fetching shared roadmap:', error);
      return null;
    }
  },

  // ==================== SKILL GAP ANALYSIS ====================

  // Analyze skill gap for a job
  async analyzeSkillGapForJob(jobId) {
    try {
      const response = await axios.post(`${API_BASE_URL}/jobs/${jobId}/skill-gap`, {}, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error analyzing skill gap:', error);
      return null;
    }
  },

  // Analyze skill gap for a job role
  async analyzeSkillGapForRole(role) {
    try {
      const response = await axios.post(`${API_BASE_URL}/roles/${encodeURIComponent(role)}/skill-gap`, {}, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error analyzing skill gap:', error);
      return null;
    }
  },

  // Get user's skill gap analyses
  async getUserSkillGapAnalyses() {
    try {
      const response = await axios.get(`${API_BASE_URL}/skill-gap/user`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching skill gap analyses:', error);
      return { analyses: [], total: 0 };
    }
  },

  // ==================== AI RECOMMENDATIONS ====================

  // Get AI recommendations
  async getRecommendations(type = null, limit = 10) {
    try {
      let url = `${API_BASE_URL}/recommendations?limit=${limit}`;
      if (type) url += `&type=${type}`;

      const response = await axios.get(url, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      return { recommendations: [], total: 0 };
    }
  },

  // Mark recommendation as viewed
  async markRecommationAsViewed(recId) {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/recommendations/${recId}/view`,
        {},
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error marking recommendation as viewed:', error);
      return null;
    }
  },

  // Mark recommendation as completed
  async markRecommendationAsCompleted(recId) {
    try {
      const response = await axios.put(
        `${API_BASE_URL}/recommendations/${recId}/complete`,
        {},
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error marking recommendation as completed:', error);
      return null;
    }
  },

  // ==================== AGGREGATION STATS ====================

  // Get job aggregation statistics
  async getAggregationStats() {
    try {
      const response = await axios.get(`${API_BASE_URL}/stats/aggregation`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching aggregation stats:', error);
      return {
        totalJobs: 0,
        byType: [],
        bySource: [],
        lastUpdated: new Date()
      };
    }
  },

  // ==================== ADVANCED ROADMAP BUILDER CANVAS ====================

  // Get roadmap nodes
  async getRoadmapNodes(roadmapId) {
    try {
      const response = await axios.get(`http://localhost:5000/api/roadmaps/${roadmapId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      return response.data.nodes || [];
    } catch (error) {
      console.error('Error fetching nodes:', error);
      return [];
    }
  },

  // Update multiple roadmap nodes
  async updateRoadmapNodes(roadmapId, nodes) {
    try {
      const response = await axios.post(
        `http://localhost:5000/api/roadmaps/${roadmapId}/nodes`,
        { nodes },
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error updating nodes:', error);
      throw error;
    }
  },

  // Update single roadmap node
  async updateRoadmapNode(roadmapId, nodeData) {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/roadmaps/${roadmapId}/nodes/${nodeData.nodeId}`,
        nodeData,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error updating node:', error);
      throw error;
    }
  },

  // Delete roadmap node
  async deleteRoadmapNode(roadmapId, nodeId) {
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/roadmaps/${roadmapId}/nodes/${nodeId}`,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error deleting node:', error);
      throw error;
    }
  },

  // Update roadmap connections
  async updateRoadmapConnections(roadmapId, connections) {
    try {
      const response = await axios.post(
        `http://localhost:5000/api/roadmaps/${roadmapId}/connections`,
        { connections },
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error updating connections:', error);
      throw error;
    }
  },

  // Delete connection
  async deleteRoadmapConnection(roadmapId, connectionId) {
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/roadmaps/${roadmapId}/connections/${connectionId}`,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error deleting connection:', error);
      throw error;
    }
  },

  // Get user roadmap progress
  async getUserRoadmapProgress(roadmapId) {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/roadmaps/${roadmapId}/progress`,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching progress:', error);
      return {};
    }
  },

  // Update node progress
  async updateNodeProgress(roadmapId, nodeId, progressData) {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/roadmaps/${roadmapId}/progress/node/${nodeId}`,
        progressData,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error updating progress:', error);
      throw error;
    }
  },

  // Get skill gap analysis
  async getSkillGapAnalysis(userId, roadmapId) {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/roadmaps/${roadmapId}/analysis/skill-gap`,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error getting skill gap analysis:', error);
      throw error;
    }
  },

  // Get version history
  async getRoadmapVersions(roadmapId) {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/roadmaps/${roadmapId}/versions`,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching versions:', error);
      return { versions: [] };
    }
  },

  // Create version
  async createRoadmapVersion(roadmapId, description, changeType) {
    try {
      const response = await axios.post(
        `http://localhost:5000/api/roadmaps/${roadmapId}/versions`,
        { description, changeType },
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error creating version:', error);
      throw error;
    }
  },

  // Update roadmap metadata
  async updateRoadmap(roadmapId, data) {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/roadmaps/${roadmapId}`,
        data,
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      return response.data;
    } catch (error) {
      console.error('Error updating roadmap:', error);
      throw error;
    }
  }
};

export default jobAggregationAPI;
