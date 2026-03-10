const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Verify token and check admin privileges
 * Middleware for protecting admin routes
 */
const verifyAdminToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        message: 'No token provided',
        success: false
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
        success: false
      });
    }

    req.user = user;
    req.userId = user._id;
    next();
  } catch (err) {
    console.error('[Admin Auth Error]', err.message);
    return res.status(401).json({
      message: 'Invalid or expired token',
      success: false
    });
  }
};

/**
 * Middleware to check if user is admin or above
 */
const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: 'Authentication required',
      success: false
    });
  }

  if (!['admin', 'moderator', 'super_admin'].includes(req.user.role)) {
    return res.status(403).json({
      message: 'Admin access required',
      success: false,
      userRole: req.user.role
    });
  }

  next();
};

/**
 * Middleware to check if user is super admin
 */
const requireSuperAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      message: 'Authentication required',
      success: false
    });
  }

  if (req.user.role !== 'super_admin') {
    return res.status(403).json({
      message: 'Super admin access required',
      success: false,
      userRole: req.user.role
    });
  }

  next();
};

/**
 * Permission-based middleware
 * @param {string} permission - Required permission
 */
const requirePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        message: 'Authentication required',
        success: false
      });
    }

    // Super admin has all permissions
    if (req.user.role === 'super_admin') {
      return next();
    }

    if (!req.user.permissions || !req.user.permissions.includes(permission)) {
      return res.status(403).json({
        message: `Permission denied: ${permission} required`,
        success: false
      });
    }

    next();
  };
};

/**
 * Log admin actions for audit trail
 */
const logAdminAction = async (userId, action, target, details = {}) => {
  try {
    await User.findByIdAndUpdate(userId, {
      $push: {
        adminActionLog: {
          action,
          target,
          timestamp: new Date(),
          details
        }
      },
      lastAdminAction: new Date()
    });
  } catch (err) {
    console.error('[Admin Action Log Error]', err.message);
  }
};

module.exports = {
  verifyAdminToken,
  requireAdmin,
  requireSuperAdmin,
  requirePermission,
  logAdminAction
};
