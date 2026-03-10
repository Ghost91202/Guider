const express = require('express');
const { verifyAdminToken, requireAdmin, requireSuperAdmin, logAdminAction } = require('../middleware/adminAuth');
const { parseUploadFile } = require('../utils/bulkUploadParser');

// Models
const User = require('../models/User');
const CodingProblem = require('../models/CodingProblem');
const InterviewQuestion = require('../models/InterviewQuestion');
const CodingSubmission = require('../models/CodingSubmission');

const router = express.Router();

// ============================================================================
// ADMIN SEEDING (NO AUTH REQUIRED - ONLY FOR SETUP)
// ============================================================================

/**
 * Seed Admin User - POST /api/admin/seed
 * Creates the single admin user if it doesn't exist
 * This endpoint has NO authentication - use only during setup
 */
router.post('/seed', async (req, res) => {
  try {
    const ADMIN_CREDENTIALS = {
      name: 'Platform Admin',
      email: 'admin@guider.com',
      phone: '9876543210',
      password: 'AdminGuider@2026',
      role: 'super_admin',
      adminLevel: 'super_admin',
      permissions: ['manage_all'],
      oauthProvider: 'local'
    };

    // Check if admin already exists
    let admin = await User.findOne({ email: ADMIN_CREDENTIALS.email });

    if (admin) {
      return res.json({
        success: true,
        message: 'Admin user already exists',
        admin: {
          email: admin.email,
          phone: admin.phone,
          role: admin.role
        }
      });
    }

    // Create new admin user
    admin = new User(ADMIN_CREDENTIALS);
    await admin.save();

    return res.json({
      success: true,
      message: 'Admin user seeded successfully!',
      credentials: {
        email: ADMIN_CREDENTIALS.email,
        phone: ADMIN_CREDENTIALS.phone,
        password: ADMIN_CREDENTIALS.password,
        role: ADMIN_CREDENTIALS.role
      }
    });
  } catch (err) {
    console.error('[Admin Seed Error]', err.message);
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to seed admin user'
    });
  }
});

// ============================================================================
// ADMIN AUTHENTICATION
// ============================================================================

/**
 * Admin Login - POST /api/admin/login
 * Creates admin JWT token
 */
router.post('/login', async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) {
      return res.status(400).json({ message: 'Email/Phone and password required' });
    }

    // Find admin user
    let admin = await User.findOne({ email: emailOrPhone });
    if (!admin) {
      admin = await User.findOne({ phone: emailOrPhone });
    }

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if user is admin
    if (!['admin', 'moderator', 'super_admin'].includes(admin.role)) {
      return res.status(403).json({ message: 'Admin privileges required' });
    }

    // Verify password
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const jwt = require('jsonwebtoken');
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });

    res.json({
      token,
      admin: admin.toJSON(),
      success: true
    });
  } catch (err) {
    console.error('[Admin Login Error]', err.message);
    res.status(500).json({ message: err.message || 'Login failed', success: false });
  }
});

/**
 * Get current admin - GET /api/admin/me
 */
router.get('/me', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const admin = await User.findById(req.userId);
    res.json({ admin: admin.toJSON(), success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

// ============================================================================
// ANALYTICS & DASHBOARD
// ============================================================================

/**
 * Get dashboard overview statistics - GET /api/admin/analytics/overview
 */
router.get('/analytics/overview', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    // Fetch statistics in parallel
    const [totalUsers, activeUsers, totalProblems, totalQuestions, totalSubmissions] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ lastLoginDate: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } }),
      CodingProblem.countDocuments(),
      InterviewQuestion.countDocuments(),
      CodingSubmission.countDocuments()
    ]);

    // Recent activity
    const recentActivity = await User.find()
      .sort({ lastLoginDate: -1 })
      .limit(10)
      .select('name email lastLoginDate role');

    res.json({
      stats: {
        totalUsers,
        activeUsers,
        totalProblems,
        totalQuestions,
        totalSubmissions,
        activeUsersPercentage: Math.round((activeUsers / totalUsers) * 100)
      },
      recentActivity,
      success: true
    });
  } catch (err) {
    console.error('[Analytics Error]', err.message);
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Get detailed analytics - GET /api/admin/analytics/detailed
 */
router.get('/analytics/detailed', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    // User statistics
    const userStats = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    // Problem difficulty distribution
    const problemStats = await CodingProblem.aggregate([
      {
        $group: {
          _id: '$difficulty',
          count: { $sum: 1 }
        }
      }
    ]);

    // Interview question category distribution
    const questionStats = await InterviewQuestion.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    // Submission statistics
    const submissionStats = await CodingSubmission.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Activity over last 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const activityTrend = await User.aggregate([
      {
        $match: { createdAt: { $gte: thirtyDaysAgo } }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      userStats,
      problemStats,
      questionStats,
      submissionStats,
      activityTrend,
      success: true
    });
  } catch (err) {
    console.error('[Detailed Analytics Error]', err.message);
    res.status(500).json({ message: err.message, success: false });
  }
});

// ============================================================================
// USERS MANAGEMENT
// ============================================================================

/**
 * Get all users - GET /api/admin/users
 * Query params: page, limit, role, search
 */
router.get('/users', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const role = req.query.role;
    const search = req.query.search;

    let query = {};

    if (role && role !== 'all') {
      query.role = role;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .select('-password')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({
      users,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
      success: true
    });
  } catch (err) {
    console.error('[Get Users Error]', err.message);
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Get user by ID - GET /api/admin/users/:userId
 */
router.get('/users/:userId', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found', success: false });
    }
    res.json({ user, success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Update user - PUT /api/admin/users/:userId
 */
router.put('/users/:userId', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const { name, role, isActive, permissions } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (role) updateData.role = role;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;
    if (permissions) updateData.permissions = permissions;

    const user = await User.findByIdAndUpdate(req.params.userId, updateData, { new: true }).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'UPDATE_USER', req.params.userId, updateData);

    res.json({ user, message: 'User updated successfully', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Ban/Unban user - PATCH /api/admin/users/:userId/status
 */
router.patch('/users/:userId/status', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const { isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { isActive },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'CHANGE_USER_STATUS', req.params.userId, { isActive });

    res.json({
      user,
      message: `User ${isActive ? 'activated' : 'banned'} successfully`,
      success: true
    });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Delete user - DELETE /api/admin/users/:userId
 * Super admin only
 */
router.delete('/users/:userId', verifyAdminToken, requireSuperAdmin, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'DELETE_USER', req.params.userId, { email: user.email });

    res.json({ message: 'User deleted successfully', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

// ============================================================================
// CODING PROBLEMS MANAGEMENT
// ============================================================================

/**
 * Get all coding problems - GET /api/admin/problems
 * Query params: page, limit, difficulty, search
 */
router.get('/problems', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const difficulty = req.query.difficulty;
    const search = req.query.search;

    let query = {};

    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await CodingProblem.countDocuments(query);
    const problems = await CodingProblem.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .select('_id title difficulty tags submissions acceptanceRate createdAt')
      .sort({ createdAt: -1 });

    res.json({
      problems,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
      success: true
    });
  } catch (err) {
    console.error('[Get Problems Error]', err.message);
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Get coding problem by ID - GET /api/admin/problems/:problemId
 */
router.get('/problems/:problemId', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const problem = await CodingProblem.findById(req.params.problemId);
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found', success: false });
    }
    res.json({ problem, success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Create coding problem - POST /api/admin/problems
 */
router.post('/problems', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const { title, description, difficulty, tags, timeLimit, memoryLimit, testCases, editorial } = req.body;

    if (!title || !description || !difficulty) {
      return res.status(400).json({ message: 'Missing required fields', success: false });
    }

    const problem = new CodingProblem({
      title,
      description,
      difficulty,
      tags: tags || [],
      timeLimit: timeLimit || 1,
      memoryLimit: memoryLimit || 256,
      testCases: testCases || [],
      editorial: editorial || ''
    });

    await problem.save();

    // Log action
    await logAdminAction(req.userId, 'CREATE_PROBLEM', problem._id, { title });

    res.status(201).json({ problem, message: 'Problem created successfully', success: true });
  } catch (err) {
    console.error('[Create Problem Error]', err.message);
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Update coding problem - PUT /api/admin/problems/:problemId
 */
router.put('/problems/:problemId', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const { title, description, difficulty, tags, timeLimit, memoryLimit, testCases, editorial } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (difficulty) updateData.difficulty = difficulty;
    if (tags) updateData.tags = tags;
    if (timeLimit) updateData.timeLimit = timeLimit;
    if (memoryLimit) updateData.memoryLimit = memoryLimit;
    if (testCases) updateData.testCases = testCases;
    if (editorial) updateData.editorial = editorial;

    const problem = await CodingProblem.findByIdAndUpdate(req.params.problemId, updateData, { new: true });

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'UPDATE_PROBLEM', req.params.problemId, { title: problem.title });

    res.json({ problem, message: 'Problem updated successfully', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Delete coding problem - DELETE /api/admin/problems/:problemId
 * Super admin only
 */
router.delete('/problems/:problemId', verifyAdminToken, requireSuperAdmin, async (req, res) => {
  try {
    const problem = await CodingProblem.findByIdAndDelete(req.params.problemId);

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'DELETE_PROBLEM', req.params.problemId, { title: problem.title });

    res.json({ message: 'Problem deleted successfully', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

// ============================================================================
// INTERVIEW QUESTIONS MANAGEMENT
// ============================================================================

/**
 * Get all interview questions - GET /api/admin/questions
 * Query params: page, limit, category, difficulty, search
 */
router.get('/questions', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const category = req.query.category;
    const difficulty = req.query.difficulty;
    const search = req.query.search;

    let query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty;
    }

    if (search) {
      query.$or = [
        { question: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await InterviewQuestion.countDocuments(query);
    const questions = await InterviewQuestion.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .select('_id question category difficulty company attemptCount averageRating createdAt')
      .sort({ createdAt: -1 });

    res.json({
      questions,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
      success: true
    });
  } catch (err) {
    console.error('[Get Questions Error]', err.message);
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Get interview question by ID - GET /api/admin/questions/:questionId
 */
router.get('/questions/:questionId', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const question = await InterviewQuestion.findById(req.params.questionId);
    if (!question) {
      return res.status(404).json({ message: 'Question not found', success: false });
    }
    res.json({ question, success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Create interview question - POST /api/admin/questions
 */
router.post('/questions', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const { question, category, difficulty, sampleAnswer, company, keyPoints, tips } = req.body;

    if (!question || !category || !sampleAnswer) {
      return res.status(400).json({ message: 'Missing required fields', success: false });
    }

    const newQuestion = new InterviewQuestion({
      question,
      category,
      difficulty: difficulty || 'Medium',
      sampleAnswer,
      company: company || 'General',
      keyPoints: keyPoints || [],
      tips: tips || [],
      isActive: true
    });

    await newQuestion.save();

    // Log action
    await logAdminAction(req.userId, 'CREATE_QUESTION', newQuestion._id, { category });

    res.status(201).json({ question: newQuestion, message: 'Question created successfully', success: true });
  } catch (err) {
    console.error('[Create Question Error]', err.message);
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Update interview question - PUT /api/admin/questions/:questionId
 */
router.put('/questions/:questionId', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    const { question, category, difficulty, sampleAnswer, company, keyPoints, tips, isActive } = req.body;

    const updateData = {};
    if (question) updateData.question = question;
    if (category) updateData.category = category;
    if (difficulty) updateData.difficulty = difficulty;
    if (sampleAnswer) updateData.sampleAnswer = sampleAnswer;
    if (company) updateData.company = company;
    if (keyPoints) updateData.keyPoints = keyPoints;
    if (tips) updateData.tips = tips;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;

    const updatedQuestion = await InterviewQuestion.findByIdAndUpdate(
      req.params.questionId,
      updateData,
      { new: true }
    );

    if (!updatedQuestion) {
      return res.status(404).json({ message: 'Question not found', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'UPDATE_QUESTION', req.params.questionId, { category });

    res.json({ question: updatedQuestion, message: 'Question updated successfully', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Delete interview question - DELETE /api/admin/questions/:questionId
 * Super admin only
 */
router.delete('/questions/:questionId', verifyAdminToken, requireSuperAdmin, async (req, res) => {
  try {
    const question = await InterviewQuestion.findByIdAndDelete(req.params.questionId);

    if (!question) {
      return res.status(404).json({ message: 'Question not found', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'DELETE_QUESTION', req.params.questionId, { category: question.category });

    res.json({ message: 'Question deleted successfully', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

// ============================================================================
// BULK UPLOAD
// ============================================================================

/**
 * Upload bulk data - POST /api/admin/bulk-upload
 * Supports: problems, questions, content
 * File formats: JSON, CSV
 */
router.post('/bulk-upload', verifyAdminToken, requireAdmin, async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No file uploaded', success: false });
    }

    const file = req.files[0];
    const dataType = req.body.dataType || req.query.dataType;

    if (!dataType) {
      return res.status(400).json({ message: 'dataType parameter required', success: false });
    }

    // Parse file
    const parseResult = parseUploadFile(file.buffer, file.originalname, dataType);

    if (!parseResult.success) {
      return res.status(400).json({
        message: parseResult.error,
        success: false
      });
    }

    // Check validation
    if (!parseResult.validation.valid) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: parseResult.validation.errors,
        validCount: parseResult.validation.validCount,
        totalCount: parseResult.validation.totalCount,
        success: false
      });
    }

    let insertedCount = 0;
    let errorCount = 0;
    const errors = [];

    // Insert data based on type
    switch (dataType) {
      case 'problems':
        for (const item of parseResult.data) {
          try {
            const problem = new CodingProblem({
              title: item.title,
              description: item.description,
              difficulty: item.difficulty,
              tags: item.tags ? (typeof item.tags === 'string' ? item.tags.split(',') : item.tags) : [],
              timeLimit: item.timeLimit || 1,
              memoryLimit: item.memoryLimit || 256,
              testCases: item.testCases || []
            });
            await problem.save();
            insertedCount++;
          } catch (err) {
            errorCount++;
            errors.push(`Problem "${item.title}": ${err.message}`);
          }
        }
        break;

      case 'questions':
        for (const item of parseResult.data) {
          try {
            const question = new InterviewQuestion({
              question: item.question || item.title,
              category: item.category,
              difficulty: item.difficulty || 'Medium',
              sampleAnswer: item.sampleAnswer || item.solution || item.answer || '',
              company: item.company || 'General',
              keyPoints: item.keyPoints ? (typeof item.keyPoints === 'string' ? item.keyPoints.split(',') : item.keyPoints) : [],
              tips: item.tips ? (typeof item.tips === 'string' ? item.tips.split(',') : item.tips) : []
            });
            await question.save();
            insertedCount++;
          } catch (err) {
            errorCount++;
            errors.push(`Question "${item.question || item.title}": ${err.message}`);
          }
        }
        break;

      default:
        return res.status(400).json({ message: 'Unsupported data type', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'BULK_UPLOAD', dataType, {
      fileName: file.originalname,
      insertedCount,
      errorCount
    });

    res.json({
      message: 'Bulk upload completed',
      summary: {
        insertedCount,
        errorCount,
        totalCount: insertedCount + errorCount
      },
      errors: errors.length > 0 ? errors : undefined,
      success: insertedCount > 0
    });
  } catch (err) {
    console.error('[Bulk Upload Error]', err.message);
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Get bulk upload template - GET /api/admin/bulk-upload/template/:type
 * Returns sample JSON/CSV structure
 */
router.get('/bulk-upload/template/:type', verifyAdminToken, requireAdmin, (req, res) => {
  const { type, format } = req.query;
  const fileFormat = format || 'json';

  const templates = {
    problems: {
      json: {
        problems: [
          {
            title: "Two Sum",
            description: "Find two numbers that add up to target",
            difficulty: "Easy",
            tags: "Array,Hashing",
            timeLimit: 1,
            memoryLimit: 256
          }
        ]
      },
      csv: "title,description,difficulty,tags,timeLimit,memoryLimit\nTwo Sum,Find two numbers that add up to target,Easy,Array\\,Hashing,1,256"
    },
    questions: {
      json: {
        questions: [
          {
            question: "Tell me about yourself",
            category: "HR Interview Questions",
            difficulty: "Easy",
            sampleAnswer: "This is a sample introduction about myself...",
            company: "Google",
            keyPoints: ["Be concise", "Highlight achievements"],
            tips: ["Start with current role", "Connect to job"]
          }
        ]
      },
      csv: "question,category,difficulty,sampleAnswer,company,keyPoints\nTell me about yourself,HR Interview Questions,Easy,This is a sample introduction,Google,Be concise\\,Highlight achievements"
    }
  };

  const template = templates[req.params.type]?.[fileFormat];

  if (!template) {
    return res.status(404).json({ message: 'Template not found', success: false });
  }

  if (fileFormat === 'json') {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="template-${req.params.type}.json"`);
    res.send(JSON.stringify(template, null, 2));
  } else {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="template-${req.params.type}.csv"`);
    res.send(template);
  }
});

// ============================================================================
// ADMIN MANAGEMENT (Super Admin Only)
// ============================================================================

/**
 * Get all admins - GET /api/admin/admins
 * Super admin only
 */
router.get('/admins', verifyAdminToken, requireSuperAdmin, async (req, res) => {
  try {
    const admins = await User.find({ role: { $in: ['admin', 'moderator', 'super_admin'] } })
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({ admins, success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Create admin - POST /api/admin/admins
 * Super admin only
 */
router.post('/admins', verifyAdminToken, requireSuperAdmin, async (req, res) => {
  try {
    const { name, email, phone, password, role, permissions } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'Missing required fields', success: false });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'Email already exists', success: false });
    }

    // Create admin
    const admin = new User({
      name,
      email,
      phone,
      password,
      role: role || 'admin',
      permissions: permissions || ['manage_problems', 'manage_questions', 'manage_users'],
      isActive: true
    });

    await admin.save();

    // Log action
    await logAdminAction(req.userId, 'CREATE_ADMIN', admin._id, { email, role });

    res.status(201).json({ admin: admin.toJSON(), message: 'Admin created successfully', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Update admin permissions - PUT /api/admin/admins/:adminId/permissions
 * Super admin only
 */
router.put('/admins/:adminId/permissions', verifyAdminToken, requireSuperAdmin, async (req, res) => {
  try {
    const { permissions } = req.body;

    const admin = await User.findByIdAndUpdate(
      req.params.adminId,
      { permissions },
      { new: true }
    ).select('-password');

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found', success: false });
    }

    // Log action
    await logAdminAction(req.userId, 'UPDATE_ADMIN_PERMISSIONS', req.params.adminId, { permissions });

    res.json({ admin, message: 'Admin permissions updated', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

/**
 * Delete admin - DELETE /api/admin/admins/:adminId
 * Super admin only
 */
router.delete('/admins/:adminId', verifyAdminToken, requireSuperAdmin, async (req, res) => {
  try {
    // Prevent deleting the last super admin
    const superAdminCount = await User.countDocuments({ role: 'super_admin' });
    const adminToDelete = await User.findById(req.params.adminId);

    if (adminToDelete?.role === 'super_admin' && superAdminCount <= 1) {
      return res.status(400).json({
        message: 'Cannot delete the last super admin',
        success: false
      });
    }

    await User.findByIdAndDelete(req.params.adminId);

    // Log action
    await logAdminAction(req.userId, 'DELETE_ADMIN', req.params.adminId, { role: adminToDelete.role });

    res.json({ message: 'Admin deleted successfully', success: true });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

// ============================================================================
// ADMIN ACTION LOGS
// ============================================================================

/**
 * Get admin action logs - GET /api/admin/logs
 * Super admin only
 */
router.get('/logs', verifyAdminToken, requireSuperAdmin, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const total = await User.countDocuments({ role: { $in: ['admin', 'moderator', 'super_admin'] } });
    const logs = await User.aggregate([
      {
        $match: { role: { $in: ['admin', 'moderator', 'super_admin'] } }
      },
      {
        $unwind: '$adminActionLog'
      },
      {
        $sort: { 'adminActionLog.timestamp': -1 }
      },
      {
        $skip: (page - 1) * limit
      },
      {
        $limit: limit
      },
      {
        $project: {
          administrator: '$name',
          action: '$adminActionLog.action',
          target: '$adminActionLog.target',
          timestamp: '$adminActionLog.timestamp',
          details: '$adminActionLog.details'
        }
      }
    ]);

    res.json({
      logs,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
      success: true
    });
  } catch (err) {
    res.status(500).json({ message: err.message, success: false });
  }
});

module.exports = router;
