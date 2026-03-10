// Subscription check middleware
function requireSubscription(plan = 'pro') {
  return function (req, res, next) {
    if (!req.user || !req.user.subscriptionPlan || req.user.subscriptionPlan === 'free' || req.user.subscriptionStatus !== 'active') {
      return res.status(403).json({ message: 'Premium subscription required' });
    }
    if (plan === 'enterprise' && req.user.subscriptionPlan !== 'enterprise') {
      return res.status(403).json({ message: 'Enterprise subscription required' });
    }
    next();
  };
}
// Role-based access control middleware
function requireRole(roles) {
  return function (req, res, next) {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: insufficient permissions' });
    }
    next();
  };
}
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log(`\n[AUTH MIDDLEWARE] Starting verification`);
  console.log(`  → Auth header: ${authHeader ? 'Present' : 'MISSING'}`);

  const token = authHeader?.split(' ')[1];
  if (!token) {
    console.error('[AUTH] No token provided');
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    console.log(`  → Token format: Valid (${token.substring(0, 20)}...)`);
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    console.log(`  → Token decoded | User ID: ${decoded.id}`);

    req.userId = decoded.id;

    // fetch full user from database to ensure role is accurate
    const user = await User.findById(decoded.id).select('_id email role companyName company');
    if (!user) {
      console.error(`[AUTH] User NOT found in DB for ID: ${decoded.id}`);
      return res.status(401).json({ message: 'User not found' });
    }

    console.log(`  → User found in DB`);
    console.log(`    - ID: ${user._id}`);
    console.log(`    - Email: ${user.email}`);
    console.log(`    - Role: "${user.role}"`);
    console.log(`    - Role type: ${typeof user.role}`);
    console.log(`    - Role === 'recruiter': ${user.role === 'recruiter'}`);

    req.user = { id: user._id, role: user.role, email: user.email, companyName: user.companyName, company: user.company };
    req.userId = user._id;

    console.log(`  ✅ Auth successful\n`);
    next();
  } catch (err) {
    console.error(`[AUTH] Error: ${err.message}`);
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Export all middleware after all functions are defined
module.exports = {
  verifyToken,
  requireRole,
  requireSubscription
};
