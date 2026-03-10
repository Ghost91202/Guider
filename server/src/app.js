require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

const app = express();

// Middleware - CORS FIRST before rate limiter
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:5000'],
  credentials: true
}));

app.use(helmet());

// Rate limiting - generous for development
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10000, // 1000 requests per 15 minutes
  message: 'Too many requests, please try again later.',
  standardHeaders: true, // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false, // Disable `X-RateLimit-*` headers
  skip: (req) => {
    // Skip rate limiting for health checks
    return req.path === '/api/health';
  }
});
app.use(limiter);

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Handle multipart form data with file uploads
app.use(upload.any());

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    server: 'running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Routes (kept as relative to server folder)
app.use('/api/auth', require('../routes/auth'));
app.use('/api/profile', require('../routes/profile'));
app.use('/api/jobs', require('../routes/jobs'));
app.use('/api/companies', require('../routes/companies'));
app.use('/api/applications', require('../routes/applications'));
app.use('/api/users', require('../routes/users'));
app.use('/api/search', require('../routes/candidateSearch'));
app.use('/api/recruiter', require('../routes/recruiterDashboard'));
app.use('/api/ats', require('../routes/ats'));
app.use('/api/interview-invites', require('../routes/interviewInvites'));
app.use('/api/subscription', require('../routes/subscription'));
app.use('/api/trial', require('../routes/trial'));
app.use('/api/candidate-dashboard', require('../routes/candidateDashboard'));
app.use('/api/notifications', require('../routes/notifications'));
app.use('/api/interview-practice', require('../routes/interviewPractice'));
app.use('/api/learning', require('../routes/learning'));
app.use('/api/learning-modules', require('../routes/learningModules'));
app.use('/api/candidate-profile', require('../routes/candidateProfile'));
app.use('/api/job-matching', require('../routes/jobMatching'));
app.use('/api/auto-apply', require('../routes/autoApplyEnhanced'));
app.use('/api/notifications', require('../routes/notificationCenter'));
app.use('/api/coding-practice', require('../routes/codingPractice'));
app.use('/api/jobs-aggregation', require('../routes/jobAggregation'));
// Premium features routes
app.use('/api/candidate', require('../routes/candidatePremium'));
app.use('/api/recruiter-premium', require('../routes/recruiterPremium'));
// Experience-level roadmaps
app.use('/api/roadmaps', require('../routes/roadmaps'));
// AI Intelligence Layer
app.use('/api/ai', require('../modules/ai/ai.routes'));
// Admin Dashboard & Management
app.use('/api/admin', require('../routes/admin'));

// Error handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
});

module.exports = app;
