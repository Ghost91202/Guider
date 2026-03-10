const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');

const AggregatedJob = require('../models/AggregatedJob');
const CareerRoadmap = require('../models/CareerRoadmap');
const AIRecommendation = require('../models/AIRecommendation');
const jobAggregationService = require('../utils/jobAggregationService');
const aiJobProcessingService = require('../utils/aiJobProcessingService');
const skillGapAnalysisService = require('../utils/skillGapAnalysisService');

// ==================== JOB SEARCH & FILTERING ====================

// GET all active jobs with filters
router.get('/jobs', async (req, res) => {
  try {
    const { keyword, location, jobType, skills, experience, limit = 20, page = 1 } = req.query;

    let query = { isActive: true, isExpired: false };

    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { company: { $regex: keyword, $options: 'i' } },
        { jobDescription: { $regex: keyword, $options: 'i' } }
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (jobType) {
      query.jobType = jobType;
    }

    if (skills) {
      const skillArray = typeof skills === 'string' ? [skills] : skills;
      query.skillsRequired = { $in: skillArray };
    }

    if (experience) {
      const [minExp, maxExp] = experience.split('-').map(Number);
      query.$and = [
        { experienceMin: { $lte: maxExp } },
        { experienceMax: { $gte: minExp } }
      ];
    }

    const skip = (page - 1) * limit;
    const total = await AggregatedJob.countDocuments(query);
    const jobs = await AggregatedJob.find(query)
      .sort({ postedDate: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    res.json({
      jobs,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single job details
router.get('/jobs/:jobId', async (req, res) => {
  try {
    const job = await AggregatedJob.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    // Increment view count
    job.viewCount = (job.viewCount || 0) + 1;
    await job.save();

    res.json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== JOB AGGREGATION ====================

// GET job aggregation stats
router.get('/stats/aggregation', async (req, res) => {
  try {
    const stats = await jobAggregationService.getAggregationStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST trigger job aggregation (admin only)
router.post('/admin/aggregate-jobs', verifyToken, async (req, res) => {
  try {
    // Check if admin (you can add role checking)
    const results = await jobAggregationService.aggregateAllSources();
    res.json({
      message: 'Job aggregation triggered',
      results
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST mark expired jobs
router.post('/admin/mark-expired', verifyToken, async (req, res) => {
  try {
    const result = await jobAggregationService.markExpiredJobs();
    res.json({
      message: 'Expired jobs marked',
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== AI PROCESSING ====================

// POST process jobs with AI
router.post('/admin/process-jobs-ai', verifyToken, async (req, res) => {
  try {
    const results = await aiJobProcessingService.processAllJobsForAI();
    res.json({
      message: 'AI processing completed',
      ...results
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST process single job with AI
router.post('/jobs/:jobId/process-ai', verifyToken, async (req, res) => {
  try {
    const result = await aiJobProcessingService.processJobForAI(req.params.jobId);
    res.json({
      message: 'Job processed with AI',
      ...result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== CAREER ROADMAPS ====================

// GET all career roadmaps
router.get('/roadmaps', async (req, res) => {
  try {
    const { jobRole, keyword, limit = 20, page = 1 } = req.query;

    let query = { isPublic: true };

    if (jobRole) {
      query.jobRole = { $regex: jobRole, $options: 'i' };
    }

    if (keyword) {
      query.$or = [
        { jobRole: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { skillsRequired: { $in: [new RegExp(keyword, 'i')] } }
      ];
    }

    const skip = (page - 1) * limit;
    const total = await CareerRoadmap.countDocuments(query);
    const roadmaps = await CareerRoadmap.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    res.json({
      roadmaps,
      total,
      page: parseInt(page),
      limit: parseInt(limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single roadmap
router.get('/roadmaps/:roadmapId', async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET roadmap for job
router.get('/jobs/:jobId/roadmap', async (req, res) => {
  try {
    const roadmap = await aiJobProcessingService.generateRoadmapForJob(req.params.jobId);
    res.json(roadmap);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create custom roadmap
router.post('/roadmaps/custom', async (req, res) => {
  try {
    const {
      jobRole,
      description,
      stages,
      timelineOptions,
      customizations
    } = req.body;

    const roadmap = new CareerRoadmap({
      roadmapId: `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      jobRole,
      description,
      stages,
      timelineOptions,
      customizations,
      isCustom: true,
      createdBy: null, // Allow anonymous for testing
      isPublic: false
    });

    await roadmap.save();
    res.json({ message: 'Custom roadmap created', roadmap });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update custom roadmap
router.put('/roadmaps/custom/:roadmapId', verifyToken, async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findOne({
      _id: req.params.roadmapId,
      createdBy: req.userId
    });

    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found or access denied' });
    }

    const updates = req.body;
    Object.assign(roadmap, updates);
    roadmap.lastUpdated = new Date();

    await roadmap.save();
    res.json({ message: 'Roadmap updated', roadmap });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST duplicate roadmap template
router.post('/roadmaps/:roadmapId/duplicate', verifyToken, async (req, res) => {
  try {
    const originalRoadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!originalRoadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    const duplicatedRoadmap = new CareerRoadmap({
      ...originalRoadmap.toObject(),
      _id: undefined,
      roadmapId: `duplicated-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      isCustom: true,
      createdBy: req.userId,
      isPublic: false,
      customizations: {
        duplicatedFrom: req.params.roadmapId
      }
    });

    await duplicatedRoadmap.save();
    res.json({ message: 'Roadmap duplicated', roadmap: duplicatedRoadmap });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST update roadmap progress
router.post('/roadmaps/:roadmapId/progress', verifyToken, async (req, res) => {
  try {
    const { completedStages, currentStage, completionPercentage, notes } = req.body;

    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    roadmap.progressTracking = {
      ...roadmap.progressTracking,
      completedStages: completedStages || roadmap.progressTracking.completedStages,
      currentStage: currentStage || roadmap.progressTracking.currentStage,
      completionPercentage: completionPercentage || roadmap.progressTracking.completionPercentage,
      lastUpdated: new Date()
    };

    await roadmap.save();
    res.json({ message: 'Progress updated', progress: roadmap.progressTracking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET user's custom roadmaps
router.get('/roadmaps/custom', verifyToken, async (req, res) => {
  try {
    const roadmaps = await CareerRoadmap.find({
      createdBy: req.userId,
      isCustom: true
    }).sort({ lastUpdated: -1 });

    res.json({ roadmaps });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST generate AI roadmap
router.post('/roadmaps/ai-generate', verifyToken, async (req, res) => {
  try {
    const { jobRole, experience, skills, preferences } = req.body;

    // This would integrate with an AI service to generate roadmaps
    const aiRoadmap = await aiJobProcessingService.generateAIRoadmap({
      jobRole,
      experience,
      skills,
      preferences
    });

    res.json({ roadmap: aiRoadmap });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET AI roadmap suggestions
router.get('/roadmaps/:roadmapId/ai-suggestions', verifyToken, async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    // Generate AI suggestions based on the roadmap
    const suggestions = await aiJobProcessingService.generateRoadmapSuggestions(roadmap);

    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST export roadmap
router.post('/roadmaps/:roadmapId/export', verifyToken, async (req, res) => {
  try {
    const { format } = req.body; // pdf, png, markdown, json, csv

    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    // Generate export based on format
    const exportData = await generateRoadmapExport(roadmap, format);

    res.json({ exportData, format });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST share roadmap
router.post('/roadmaps/:roadmapId/share', verifyToken, async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findOne({
      _id: req.params.roadmapId,
      createdBy: req.userId
    });

    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found or access denied' });
    }

    const publicId = `shared-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    roadmap.publicId = publicId;
    roadmap.shareableLink = `${process.env.FRONTEND_URL}/shared-roadmap/${publicId}`;

    await roadmap.save();
    res.json({ shareableLink: roadmap.shareableLink });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET shared roadmap
router.get('/shared-roadmaps/:publicId', async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findOne({ publicId: req.params.publicId });
    if (!roadmap) {
      return res.status(404).json({ error: 'Shared roadmap not found' });
    }

    res.json({ roadmap });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Helper function for export generation
async function generateRoadmapExport(roadmap, format) {
  // This would implement the actual export logic
  // For now, return basic structure
  switch (format) {
    case 'json':
      return roadmap.toObject();
    case 'markdown':
      return generateMarkdownExport(roadmap);
    case 'csv':
      return generateCSVExport(roadmap);
    default:
      return roadmap.toObject();
  }
}

function generateMarkdownExport(roadmap) {
  let markdown = `# ${roadmap.jobRole} Roadmap\n\n`;
  markdown += `${roadmap.description}\n\n`;

  roadmap.stages.forEach((stage, index) => {
    markdown += `## Stage ${index + 1}: ${stage.stageName}\n\n`;
    markdown += `${stage.description}\n\n`;
    markdown += `**Duration:** ${stage.duration} weeks\n\n`;
    markdown += `**Skills:** ${stage.skills.join(', ')}\n\n`;

    if (stage.projects && stage.projects.length > 0) {
      markdown += `**Projects:**\n`;
      stage.projects.forEach(project => {
        markdown += `- ${project.title}: ${project.description}\n`;
      });
      markdown += '\n';
    }

    if (stage.learningResources && stage.learningResources.length > 0) {
      markdown += `**Resources:**\n`;
      stage.learningResources.forEach(resource => {
        markdown += `- [${resource.title}](${resource.url}) - ${resource.provider}\n`;
      });
      markdown += '\n';
    }
  });

  return markdown;
}

function generateCSVExport(roadmap) {
  const csvData = [];
  csvData.push(['Stage', 'Name', 'Duration', 'Skills', 'Projects', 'Resources']);

  roadmap.stages.forEach(stage => {
    const projects = stage.projects ? stage.projects.map(p => p.title).join('; ') : '';
    const resources = stage.learningResources ? stage.learningResources.map(r => r.title).join('; ') : '';

    csvData.push([
      stage.stageNumber,
      stage.stageName,
      stage.duration,
      stage.skills.join('; '),
      projects,
      resources
    ]);
  });

  return csvData;
}

// ==================== SKILL GAP ANALYSIS ====================

// POST analyze skill gap for job
router.post('/jobs/:jobId/skill-gap', verifyToken, async (req, res) => {
  try {
    const analysis = await skillGapAnalysisService.analyzeSkillGapForJob(
      req.userId,
      req.params.jobId
    );
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST analyze skill gap for role
router.post('/roles/:role/skill-gap', verifyToken, async (req, res) => {
  try {
    const analysis = await skillGapAnalysisService.analyzeSkillGapForRole(
      req.userId,
      req.params.role
    );
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET user's skill gap analyses
router.get('/skill-gap/user', verifyToken, async (req, res) => {
  try {
    const analyses = await AggregatedJob.SkillGapAnalysis
      .find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      analyses,
      total: analyses.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== AI RECOMMENDATIONS ====================

// GET user AI recommendations
router.get('/recommendations', verifyToken, async (req, res) => {
  try {
    const { type, limit = 10 } = req.query;

    let query = { userId: req.userId };
    if (type) {
      query.recommendationType = type;
    }

    const recommendations = await AIRecommendation.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .lean();

    res.json({ recommendations, total: recommendations.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create recommendation
router.post('/recommendations', verifyToken, async (req, res) => {
  try {
    const rec = new AIRecommendation({
      userId: req.userId,
      ...req.body
    });
    await rec.save();
    res.json(rec);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT mark recommendation as viewed
router.put('/recommendations/:recId/view', verifyToken, async (req, res) => {
  try {
    const rec = await AIRecommendation.findByIdAndUpdate(
      req.params.recId,
      {
        isViewed: true,
        viewedAt: new Date()
      },
      { new: true }
    );
    res.json(rec);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT mark recommendation as completed
router.put('/recommendations/:recId/complete', verifyToken, async (req, res) => {
  try {
    const rec = await AIRecommendation.findByIdAndUpdate(
      req.params.recId,
      {
        isCompleted: true,
        completedAt: new Date(),
        completionPercentage: 100
      },
      { new: true }
    );
    res.json(rec);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== JOB RECOMMENDATIONS ====================

// GET recommended jobs for user
router.get('/jobs/recommended', verifyToken, async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    // For now, return recent active jobs
    // In production, use ML to recommend based on user profile
    const jobs = await AggregatedJob.find({ isActive: true, isExpired: false })
      .sort({ postedDate: -1 })
      .limit(parseInt(limit))
      .lean();

    res.json({ jobs, total: jobs.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
