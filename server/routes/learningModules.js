const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const LearningModule = require('../models/LearningModule');
const CandidateProfile = require('../models/CandidateProfile');
const User = require('../models/User');

// ==================== GET METHODS ====================

// GET all learning modules with filters
router.get('/modules', async (req, res) => {
  try {
    const { category, difficulty, tags, search, page = 1, limit = 10, isPublished = true } = req.query;

    // Build filter
    const filter = { isPublished: isPublished === 'true' || isPublished === true };
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (tags) filter.tags = { $in: Array.isArray(tags) ? tags : [tags] };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;

    const modules = await LearningModule.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('author', 'name email profilePicture');

    const total = await LearningModule.countDocuments(filter);

    res.json({
      modules,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single module by ID
router.get('/modules/:id', async (req, res) => {
  try {
    const module = await LearningModule.findById(req.params.id)
      .populate('author', 'name email profilePicture')
      .populate('prerequisites', 'title difficulty');

    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }

    // Increment enrolledCount if user is authenticated
    if (req.headers.authorization) {
      try {
        const token = req.headers.authorization.split(' ')[1];
        const decoded = require('jsonwebtoken').verify(token, process.env.JWT_SECRET || 'secret');
        if (decoded && !module.enrolledCount) {
          module.enrolledCount = (module.enrolledCount || 0) + 1;
          await module.save();
        }
      } catch (e) {
        // Ignore token verification errors
      }
    }

    res.json(module);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET modules by category
router.get('/categories/:category', async (req, res) => {
  try {
    const modules = await LearningModule.find({
      category: req.params.category,
      isPublished: true,
    })
      .select('title description category difficulty tags rating enrolledCount')
      .sort({ rating: -1 });

    res.json({ category: req.params.category, modules, total: modules.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET categories list
router.get('/categories', async (req, res) => {
  try {
    const categories = [
      'frontend',
      'backend',
      'fullstack',
      'devops',
      'database',
      'mobile',
      'cloud',
      'ai-ml',
      'data-science',
      'soft-skills',
      'career',
      'interview-prep',
      'coding',
      'design'
    ];

    const categoryStats = await Promise.all(
      categories.map(async (cat) => ({
        name: cat,
        count: await LearningModule.countDocuments({ category: cat, isPublished: true }),
        label: cat.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
      }))
    );

    res.json(categoryStats.filter(c => c.count > 0));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== CREATE METHODS ====================

// CREATE new learning module (admin only)
router.post('/modules', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !['admin', 'super_admin', 'moderator'].includes(user.role)) {
      return res.status(403).json({ error: 'Only admins can create modules' });
    }

    const {
      title,
      description,
      category,
      difficulty,
      tags,
      content,
      videoUrl,
      duration,
      resources,
      prerequisites,
    } = req.body;

    if (!title || !description || !category || !difficulty || !content) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newModule = new LearningModule({
      title,
      description,
      category,
      difficulty,
      tags: tags || [],
      content,
      videoUrl,
      duration,
      resources: resources || [],
      prerequisites: prerequisites || [],
      author: req.userId,
      isPublished: true,
    });

    await newModule.save();
    res.json({ message: 'Module created successfully', module: newModule });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== UPDATE METHODS ====================

// UPDATE learning module (admin only)
router.put('/modules/:id', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !['admin', 'super_admin', 'moderator'].includes(user.role)) {
      return res.status(403).json({ error: 'Only admins can update modules' });
    }

    const module = await LearningModule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }

    res.json({ message: 'Module updated successfully', module });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADD review to module
router.post('/modules/:id/review', verifyToken, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const module = await LearningModule.findById(req.params.id);
    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }

    // Add review
    module.reviews.push({
      userId: req.userId,
      rating,
      comment,
    });

    // Update overall rating
    const totalRating = module.reviews.reduce((sum, r) => sum + r.rating, 0);
    module.rating = (totalRating / module.reviews.length).toFixed(1);

    await module.save();
    res.json({ message: 'Review added successfully', module });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== DELETE METHODS ====================

// DELETE learning module (admin only)
router.delete('/modules/:id', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !['admin', 'super_admin'].includes(user.role)) {
      return res.status(403).json({ error: 'Only admins can delete modules' });
    }

    const module = await LearningModule.findByIdAndDelete(req.params.id);
    if (!module) {
      return res.status(404).json({ error: 'Module not found' });
    }

    res.json({ message: 'Module deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
