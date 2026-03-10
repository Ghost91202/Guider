const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const RoadmapNode = require('../models/RoadmapNode');
const RoadmapConnection = require('../models/RoadmapConnection');
const UserRoadmapProgress = require('../models/UserRoadmapProgress');
const RoadmapVersion = require('../models/RoadmapVersion');
const CareerRoadmap = require('../models/CareerRoadmap');

// ============ GET ROADMAP ============
router.get('/:roadmapId', verifyToken, async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    const nodes = await RoadmapNode.find({ roadmapId: req.params.roadmapId });
    const connections = await RoadmapConnection.find({ roadmapId: req.params.roadmapId });

    res.json({
      roadmap,
      nodes,
      connections,
      nodeCount: nodes.length,
      connectionCount: connections.length
    });
  } catch (error) {
    console.error('Error fetching roadmap:', error);
    res.status(500).json({ error: 'Failed to fetch roadmap' });
  }
});

// ============ UPDATE ROADMAP NODES ============
router.post('/:roadmapId/nodes', verifyToken, async (req, res) => {
  try {
    const { nodes } = req.body;
    const roadmapId = req.params.roadmapId;

    const processedNodes = await Promise.all(
      nodes.map(async (nodeData) => {
        let node = await RoadmapNode.findOne({
          nodeId: nodeData.nodeId,
          roadmapId
        });

        if (node) {
          Object.assign(node, nodeData);
        } else {
          node = new RoadmapNode({
            ...nodeData,
            roadmapId
          });
        }

        return node.save();
      })
    );

    res.json({ success: true, nodes: processedNodes });
  } catch (error) {
    console.error('Error updating nodes:', error);
    res.status(500).json({ error: 'Failed to update nodes' });
  }
});

// ============ UPDATE SINGLE NODE ============
router.put('/:roadmapId/nodes/:nodeId', verifyToken, async (req, res) => {
  try {
    const { roadmapId, nodeId } = req.params;
    const nodeData = req.body;

    let node = await RoadmapNode.findOne({ nodeId, roadmapId });

    if (!node) {
      node = new RoadmapNode({
        nodeId,
        roadmapId,
        ...nodeData
      });
    } else {
      Object.assign(node, nodeData);
    }

    const saved = await node.save();
    res.json({ success: true, node: saved });
  } catch (error) {
    console.error('Error updating node:', error);
    res.status(500).json({ error: 'Failed to update node' });
  }
});

// ============ DELETE NODE ============
router.delete('/:roadmapId/nodes/:nodeId', verifyToken, async (req, res) => {
  try {
    const { roadmapId, nodeId } = req.params;

    // Delete node
    await RoadmapNode.deleteOne({ nodeId, roadmapId });

    // Delete related connections
    await RoadmapConnection.deleteMany({
      $or: [
        { fromNodeId: nodeId, roadmapId },
        { toNodeId: nodeId, roadmapId }
      ]
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting node:', error);
    res.status(500).json({ error: 'Failed to delete node' });
  }
});

// ============ UPDATE CONNECTIONS ============
router.post('/:roadmapId/connections', verifyToken, async (req, res) => {
  try {
    const { connections } = req.body;
    const roadmapId = req.params.roadmapId;

    const processedConnections = await Promise.all(
      connections.map(async (connData) => {
        let connection = await RoadmapConnection.findOne({
          connectionId: connData.connectionId,
          roadmapId
        });

        if (connection) {
          Object.assign(connection, connData);
        } else {
          connection = new RoadmapConnection({
            ...connData,
            roadmapId
          });
        }

        return connection.save();
      })
    );

    res.json({ success: true, connections: processedConnections });
  } catch (error) {
    console.error('Error updating connections:', error);
    res.status(500).json({ error: 'Failed to update connections' });
  }
});

// ============ DELETE CONNECTION ============
router.delete('/:roadmapId/connections/:connectionId', verifyToken, async (req, res) => {
  try {
    const { roadmapId, connectionId } = req.params;

    await RoadmapConnection.deleteOne({ connectionId, roadmapId });
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting connection:', error);
    res.status(500).json({ error: 'Failed to delete connection' });
  }
});

// ============ USER PROGRESS ============
router.get('/:roadmapId/progress', verifyToken, async (req, res) => {
  try {
    const progress = await UserRoadmapProgress.findOne({
      userId: req.userId,
      roadmapId: req.params.roadmapId
    });

    if (!progress) {
      const newProgress = new UserRoadmapProgress({
        userId: req.userId,
        roadmapId: req.params.roadmapId,
        startDate: new Date(),
        nodeProgress: []
      });
      await newProgress.save();
      return res.json(newProgress);
    }

    res.json(progress);
  } catch (error) {
    console.error('Error fetching progress:', error);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

router.put('/:roadmapId/progress/node/:nodeId', verifyToken, async (req, res) => {
  try {
    const { roadmapId, nodeId } = req.params;
    const progressData = req.body;

    let progress = await UserRoadmapProgress.findOne({
      userId: req.userId,
      roadmapId
    });

    if (!progress) {
      progress = new UserRoadmapProgress({
        userId: req.userId,
        roadmapId,
        nodeProgress: []
      });
    }

    const nodeIdx = progress.nodeProgress.findIndex(np => np.nodeId.toString() === nodeId);

    if (nodeIdx >= 0) {
      progress.nodeProgress[nodeIdx] = {
        ...progress.nodeProgress[nodeIdx],
        ...progressData
      };
    } else {
      progress.nodeProgress.push({
        nodeId,
        ...progressData
      });
    }

    // Update overall progress
    const completed = progress.nodeProgress.filter(np => np.status === 'completed').length;
    progress.overallProgress = (completed / progress.nodeProgress.length) * 100;

    const saved = await progress.save();
    res.json({ success: true, progress: saved });
  } catch (error) {
    console.error('Error updating progress:', error);
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

// ============ AI ROADMAP GENERATION ============
router.post('/ai/generate', verifyToken, async (req, res) => {
  try {
    const { jobRole, experience, timeline } = req.body;

    // Mock AI generation - in production, integrate with actual AI service
    const nodes = generateAINodes(jobRole, experience, timeline);
    const connections = generateAIConnections(nodes);

    res.json({
      success: true,
      nodes,
      connections,
      message: `Generated ${nodes.length} nodes for ${jobRole}`
    });
  } catch (error) {
    console.error('Error generating AI roadmap:', error);
    res.status(500).json({ error: 'Failed to generate roadmap' });
  }
});

// ============ SKILL GAP ANALYSIS ============
router.get('/:roadmapId/analysis/skill-gap', verifyToken, async (req, res) => {
  try {
    const nodes = await RoadmapNode.find({ roadmapId: req.params.roadmapId });
    const progress = await UserRoadmapProgress.findOne({
      userId: req.userId,
      roadmapId: req.params.roadmapId
    });

    const completedSkills = [];
    const missingSkills = [];

    nodes.forEach(node => {
      const nodeProgress = progress?.nodeProgress.find(np => np.nodeId.toString() === node._id.toString());
      if (nodeProgress?.status === 'completed') {
        completedSkills.push(...node.skillsCovered);
      } else {
        missingSkills.push(...node.skillsCovered);
      }
    });

    res.json({
      completedSkills: [...new Set(completedSkills)],
      missingSkills: [...new Set(missingSkills)],
      allSkills: nodes.flatMap(n => n.skillsCovered),
      recommendations: generateRecommendations(missingSkills)
    });
  } catch (error) {
    console.error('Error analyzing skill gap:', error);
    res.status(500).json({ error: 'Failed to analyze skills' });
  }
});

// ============ EXPORT ROADMAP ============
router.get('/:roadmapId/export/:format', verifyToken, async (req, res) => {
  try {
    const { roadmapId, format } = req.params;
    const roadmap = await CareerRoadmap.findById(roadmapId);
    const nodes = await RoadmapNode.find({ roadmapId });

    if (format === 'json') {
      const data = { roadmap, nodes };
      res.json(data);
    } else if (format === 'markdown') {
      const markdown = generateMarkdown(roadmap, nodes);
      res.set('Content-Type', 'text/markdown');
      res.send(markdown);
    } else if (format === 'csv') {
      const csv = generateCSV(nodes);
      res.set('Content-Type', 'text/csv');
      res.send(csv);
    } else {
      res.status(400).json({ error: 'Unsupported format' });
    }
  } catch (error) {
    console.error('Error exporting roadmap:', error);
    res.status(500).json({ error: 'Failed to export roadmap' });
  }
});

// ============ SHARE ROADMAP ============
router.post('/:roadmapId/share', verifyToken, async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    roadmap.isPublic = true;
    roadmap.shareableLink = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/roadmap/public/${req.params.roadmapId}`;
    await roadmap.save();

    res.json({
      success: true,
      shareableLink: roadmap.shareableLink
    });
  } catch (error) {
    console.error('Error sharing roadmap:', error);
    res.status(500).json({ error: 'Failed to share roadmap' });
  }
});

// ============ VERSION HISTORY ============
router.get('/:roadmapId/versions', verifyToken, async (req, res) => {
  try {
    const versions = await RoadmapVersion.find({ roadmapId: req.params.roadmapId })
      .sort({ versionNumber: -1 });

    res.json({ versions });
  } catch (error) {
    console.error('Error fetching versions:', error);
    res.status(500).json({ error: 'Failed to fetch versions' });
  }
});

router.post('/:roadmapId/versions', verifyToken, async (req, res) => {
  try {
    const { description, changeType } = req.body;
    const roadmapId = req.params.roadmapId;

    const latestVersion = await RoadmapVersion.findOne({ roadmapId })
      .sort({ versionNumber: -1 });

    const versionNumber = (latestVersion?.versionNumber || 0) + 1;
    const nodes = await RoadmapNode.find({ roadmapId });
    const connections = await RoadmapConnection.find({ roadmapId });

    const version = new RoadmapVersion({
      roadmapId,
      versionNumber,
      description,
      changeType,
      nodes: nodes.map(n => n._id),
      connections: connections.map(c => c._id),
      createdBy: req.userId,
      isCurrent: true
    });

    await version.save();
    res.json({ success: true, version });
  } catch (error) {
    console.error('Error creating version:', error);
    res.status(500).json({ error: 'Failed to create version' });
  }
});

// ============ HELPER FUNCTIONS ============
function generateAINodes(jobRole, experience, timeline) {
  // Mock AI node generation
  const stages = {
    beginner: ['Fundamentals', 'Core Concepts', 'Basic Projects', 'Intermediate Topics'],
    intermediate: ['Advanced Concepts', 'Real Projects', 'System Design', 'Interview Prep'],
    advanced: ['Expert Topics', 'Leading Projects', 'Mentoring', 'Innovation']
  };

  const nodeNames = stages[experience] || stages.beginner;

  return nodeNames.map((name, idx) => ({
    nodeId: `node_${Date.now()}_${idx}`,
    title: `${jobRole} - ${name}`,
    description: `Learn and master ${name.toLowerCase()} for ${jobRole}`,
    difficulty: experience,
    estimatedHours: 20 + (idx * 10),
    skillsCovered: [],
    technologies: [],
    learningResources: [],
    projects: [],
    interviewTopics: [],
    positionX: idx * 250,
    positionY: 100
  }));
}

function generateAIConnections(nodes) {
  const connections = [];
  for (let i = 0; i < nodes.length - 1; i++) {
    connections.push({
      connectionId: `conn_${Date.now()}_${i}`,
      fromNodeId: nodes[i].nodeId,
      toNodeId: nodes[i + 1].nodeId,
      connectionType: 'sequential'
    });
  }
  return connections;
}

function generateRecommendations(missingSkills) {
  // Mock recommendations
  return missingSkills.slice(0, 5).map(skill => ({
    skill,
    importance: 'important',
    resources: [
      { title: `Learn ${skill}`, type: 'course', url: '#' }
    ]
  }));
}

function generateMarkdown(roadmap, nodes) {
  let md = `# ${roadmap.jobRole} Career Roadmap\n\n`;
  md += `${roadmap.description}\n\n`;

  nodes.forEach((node, idx) => {
    md += `## ${idx + 1}. ${node.title}\n`;
    md += `**Difficulty:** ${node.difficulty} | **Duration:** ${node.estimatedHours}h\n\n`;
    md += `${node.description}\n\n`;
  });

  return md;
}

function generateCSV(nodes) {
  let csv = 'Title,Difficulty,Hours,Skills,Technologies\n';
  nodes.forEach(node => {
    csv += `"${node.title}","${node.difficulty}",${node.estimatedHours},"${node.skillsCovered.join(';')}","${node.technologies.join(';')}"\n`;
  });
  return csv;
}

// ============ EXPERIENCE-LEVEL ROADMAPS ENDPOINTS ============

/**
 * GET /api/roadmaps/experience/all
 * Get all experience-level roadmaps
 */
router.get('/experience/all', async (req, res) => {
  try {
    const roadmaps = await CareerRoadmap.find({})
      .select('name description experienceLevels topics createdAt');

    res.json({
      roadmaps,
      total: roadmaps.length
    });
  } catch (error) {
    console.error('Error fetching roadmaps:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/roadmaps/experience/:roadmapId
 * Get specific experience-level roadmap with all topics
 */
router.get('/experience/:roadmapId', async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);

    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    res.json({ roadmap });
  } catch (error) {
    console.error('Error fetching roadmap:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/roadmaps/experience/:roadmapId/topics
 * Get topics filtered by experience level
 */
router.get('/experience/:roadmapId/topics', async (req, res) => {
  try {
    const { experience = 'beginner', search } = req.query;

    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    let topics = roadmap.topics || [];

    // Filter by search if provided
    if (search) {
      topics = topics.filter(t =>
        t.topicName.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter resources by experience level
    const filteredTopics = topics.map(topic => {
      const topicObj = topic.toObject ? topic.toObject() : topic;
      return {
        ...topicObj,
        resources: filterResourcesByExperience(topicObj.resources || [], experience),
        interviewQuestions: filterQuestionsByExperience(topicObj.interviewQuestions || [], experience)
      };
    });

    const totalDays = filteredTopics.reduce((sum, t) => sum + (t.estimatedDays || 0), 0);

    res.json({
      experience,
      topics: filteredTopics,
      totalTopics: filteredTopics.length,
      estimatedWeeks: Math.ceil(totalDays / 7),
      warning: search ? `Filtered to ${filteredTopics.length} topics` : null
    });
  } catch (error) {
    console.error('Error fetching topics:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/roadmaps/experience/:roadmapId/topics/:topicId
 * Get specific topic with full details
 */
router.get('/experience/:roadmapId/topics/:topicId', async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    const topic = roadmap.topics.find(t => t.topicId === req.params.topicId);
    if (!topic) {
      return res.status(404).json({ error: 'Topic not found' });
    }

    res.json({ topic });
  } catch (error) {
    console.error('Error fetching topic:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/roadmaps/experience/:roadmapId/experience-levels/:level
 * Get experience level details
 */
router.get('/experience/:roadmapId/experience-levels/:level', async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    const { level } = req.params;
    const experienceData = roadmap.experienceLevels[level];

    if (!experienceData) {
      return res.status(404).json({ error: 'Experience level not found' });
    }

    res.json({
      level,
      details: experienceData
    });
  } catch (error) {
    console.error('Error fetching experience level:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/roadmaps/experience/:roadmapId/interview-questions
 * Get interview questions by experience and topic
 */
router.get('/experience/:roadmapId/interview-questions', async (req, res) => {
  try {
    const { experience = 'beginner', topicId, frequency, page = 1, limit = 10 } = req.query;

    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    let allQuestions = [];

    // Collect questions from all relevant topics
    (roadmap.topics || []).forEach(topic => {
      if (topicId && topic.topicId !== topicId) return;

      (topic.interviewQuestions || []).forEach(q => {
        allQuestions.push({
          topicId: topic.topicId,
          topicName: topic.topicName,
          ...(q.toObject ? q.toObject() : q)
        });
      });
    });

    // Filter by difficulty based on experience
    const difficultyLevels = {
      beginner: ['beginner'],
      intermediate: ['beginner', 'intermediate'],
      advanced: ['intermediate', 'advanced'],
      expert: ['advanced', 'expert']
    };

    allQuestions = allQuestions.filter(q =>
      difficultyLevels[experience].includes(q.difficulty)
    );

    // Filter by frequency if provided
    if (frequency) {
      allQuestions = allQuestions.filter(q => q.frequency === frequency);
    }

    // Paginate
    const start = (page - 1) * limit;
    const paginatedQuestions = allQuestions.slice(start, start + parseInt(limit));

    res.json({
      questions: paginatedQuestions,
      total: allQuestions.length,
      experience,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(allQuestions.length / parseInt(limit))
    });
  } catch (error) {
    console.error('Error fetching interview questions:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/roadmaps/experience/:roadmapId/recommended-resources
 * Get recommended resources
 */
router.get('/experience/:roadmapId/recommended-resources', async (req, res) => {
  try {
    const { experience = 'beginner', type } = req.query;

    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    // Collect all resources from all topics
    let allResources = [];
    (roadmap.topics || []).forEach(topic => {
      (topic.resources || []).forEach(resource => {
        allResources.push(resource);
      });
    });

    // Filter by experience
    const difficultyLevels = {
      beginner: ['beginner'],
      intermediate: ['beginner', 'intermediate'],
      advanced: ['beginner', 'intermediate', 'advanced'],
      expert: ['beginner', 'intermediate', 'advanced', 'expert']
    };

    allResources = allResources.filter(r =>
      difficultyLevels[experience].includes(r.difficulty)
    );

    // Filter by type if provided
    if (type) {
      allResources = allResources.filter(r => r.type === type);
    }

    // Sort by relevance score
    allResources.sort((a, b) => (b.relevanceScore || 5) - (a.relevanceScore || 5));

    // Calculate stats
    const totalHours = allResources.reduce((sum, r) => sum + (r.duration || 0), 0);
    const resourceTypes = {};
    allResources.forEach(r => {
      resourceTypes[r.type] = (resourceTypes[r.type] || 0) + 1;
    });

    res.json({
      resources: allResources,
      totalHours,
      resourceTypes,
      experience
    });
  } catch (error) {
    console.error('Error fetching recommended resources:', error);
    res.status(500).json({ error: error.message });
  }
});

// Helper function to filter resources by experience
function filterResourcesByExperience(resources, experience) {
  const difficultyLevels = {
    beginner: ['beginner'],
    intermediate: ['beginner', 'intermediate'],
    advanced: ['beginner', 'intermediate', 'advanced'],
    expert: ['beginner', 'intermediate', 'advanced', 'expert']
  };

  return resources.filter(r =>
    difficultyLevels[experience].includes(r.difficulty)
  );
}

// Helper function to filter questions by experience
function filterQuestionsByExperience(questions, experience) {
  const difficultyLevels = {
    beginner: ['beginner'],
    intermediate: ['beginner', 'intermediate'],
    advanced: ['intermediate', 'advanced'],
    expert: ['advanced', 'expert']
  };

  return questions.filter(q =>
    difficultyLevels[experience].includes(q.difficulty)
  );
}

module.exports = router;
