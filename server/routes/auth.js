const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    // Validation
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'Missing required fields: name, email, phone, password' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    if (!phone.match(/^\d{10}$/)) {
      return res.status(400).json({ message: 'Phone must be 10 digits' });
    }

    // Check if email already exists
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'Email already registered' });

    // Check if phone already exists
    user = await User.findOne({ phone });
    if (user) return res.status(400).json({ message: 'Phone number already registered' });

    // Validate role - allow jobseeker and recruiter, enforce jobseeker only for default
    const allowedRoles = ['jobseeker', 'recruiter'];
    const userRole = role && allowedRoles.includes(role) ? role : 'jobseeker';

    // Create new user with selected role
    user = new User({
      name,
      email,
      phone,
      password,
      role: userRole,
      oauthProvider: 'local'
    });

    // If recruiter, create/assign a default company
    if (userRole === 'recruiter') {
      const Company = require('../models/Company');
      let company = await Company.findOne({ name: name + "'s Company" });
      if (!company) {
        company = new Company({
          name: name + "'s Company",
          website: ''
        });
        await company.save();
      }
      user.company = company._id;
      user.companyName = company.name;
    }

    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.status(201).json({
      token,
      user: user.toJSON(),
      message: 'Registration successful. Please complete your profile.'
    });
  } catch (err) {
    console.error('[Auth Register Error]', err.message);
    // handle leftover userName index causing random duplicate error
    if (err.code === 11000 && err.message && err.message.includes('userName_1')) {
      try {
        const db = require('mongoose').connection.db;
        await db.collection('users').dropIndex('userName_1');
        console.log('[Auth] dropped legacy userName index during registration');
      } catch (_) {}
      return res.status(500).json({
        message: 'Legacy database index removed; please retry registration.'
      });
    }
    res.status(500).json({ message: err.message || 'Registration failed' });
  }
});

// Login (by email or phone)
router.post('/login', async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) {
      return res.status(400).json({ message: 'Email/Phone and password required' });
    }

    // Find user by email OR phone
    let user = await User.findOne({ email: emailOrPhone });
    if (!user) {
      user = await User.findOne({ phone: emailOrPhone });
    }

    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    // If MFA is enabled, send OTP instead of full login
    if (user.mfaEnabled) {
      // TODO: Generate and send OTP
      return res.json({
        requiresMFA: true,
        userId: user._id,
        mfaMethod: user.mfaMethod,
        message: 'OTP sent to your phone/email'
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({
      token,
      user: user.toJSON()
    });
  } catch (err) {
    console.error('[Auth Login Error]', err.message);
    res.status(500).json({ message: err.message || 'Login failed' });
  }
});

// Verify MFA
router.post('/verify-mfa', async (req, res) => {
  try {
    const { userId, otp } = req.body;

    if (!userId || !otp) {
      return res.status(400).json({ message: 'User ID and OTP required' });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // TODO: Verify OTP against what was sent
    // For now, accept any 6-digit OTP
    if (!otp.match(/^\d{6}$/)) {
      return res.status(400).json({ message: 'Invalid OTP format' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token, user: user.toJSON() });
  } catch (err) {
    console.error('[Auth MFA Error]', err.message);
    res.status(500).json({ message: err.message || 'MFA verification failed' });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const user = await User.findById(decoded.id);

    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.toJSON());
  } catch (err) {
    console.error('[Auth Me Error]', err.message);
    res.status(401).json({ message: 'Invalid token' });
  }
});

// OAuth Google Login/Register
router.post('/oauth/google', async (req, res) => {
  try {
    const { googleId, email, name, photoUrl } = req.body;

    if (!googleId || !email) {
      return res.status(400).json({ message: 'googleId and email required' });
    }

    // Find user by Google ID
    let user = await User.findOne({ googleId });

    if (!user) {
      // Check if email already exists
      user = await User.findOne({ email });
      if (user) {
        // Link Google ID to existing user
        user.googleId = googleId;
        user.oauthProvider = 'google';
      } else {
        // Create new user
        user = new User({
          name: name || 'Google User',
          email,
          googleId,
          password: Math.random().toString(36).slice(-8), // Random password
          role: 'jobseeker',
          oauthProvider: 'google',
          oauthPhotoUrl: photoUrl,
          phone: '' // Allow empty phone for OAuth users initially
        });
      }
    }

    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token, user: user.toJSON() });
  } catch (err) {
    console.error('[OAuth Google Error]', err.message);
    res.status(500).json({ message: err.message || 'Google login failed' });
  }
});

// OAuth GitHub Login/Register
router.post('/oauth/github', async (req, res) => {
  try {
    const { githubId, email, name, photoUrl } = req.body;

    if (!githubId || !email) {
      return res.status(400).json({ message: 'githubId and email required' });
    }

    // Find user by GitHub ID
    let user = await User.findOne({ githubId });

    if (!user) {
      // Check if email already exists
      user = await User.findOne({ email });
      if (user) {
        // Link GitHub ID to existing user
        user.githubId = githubId;
        user.oauthProvider = 'github';
      } else {
        // Create new user
        user = new User({
          name: name || 'GitHub User',
          email,
          githubId,
          password: Math.random().toString(36).slice(-8), // Random password
          role: 'jobseeker',
          oauthProvider: 'github',
          oauthPhotoUrl: photoUrl,
          phone: '' // Allow empty phone for OAuth users initially
        });
      }
    }

    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token, user: user.toJSON() });
  } catch (err) {
    console.error('[OAuth GitHub Error]', err.message);
    res.status(500).json({ message: err.message || 'GitHub login failed' });
  }
});

// OAuth LinkedIn Login/Register
router.post('/oauth/linkedin', async (req, res) => {
  try {
    const { linkedinId, email, name, photoUrl } = req.body;

    if (!linkedinId || !email) {
      return res.status(400).json({ message: 'linkedinId and email required' });
    }

    // Find user by LinkedIn ID
    let user = await User.findOne({ linkedinId });

    if (!user) {
      // Check if email already exists
      user = await User.findOne({ email });
      if (user) {
        // Link LinkedIn ID to existing user
        user.linkedinId = linkedinId;
        user.oauthProvider = 'linkedin';
      } else {
        // Create new user
        user = new User({
          name: name || 'LinkedIn User',
          email,
          linkedinId,
          password: Math.random().toString(36).slice(-8), // Random password
          role: 'jobseeker',
          oauthProvider: 'linkedin',
          oauthPhotoUrl: photoUrl,
          phone: '' // Allow empty phone for OAuth users initially
        });
      }
    }

    await user.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token, user: user.toJSON() });
  } catch (err) {
    console.error('[OAuth LinkedIn Error]', err.message);
    res.status(500).json({ message: err.message || 'LinkedIn login failed' });
  }
});

// DEBUG ENDPOINT: Update user role (REMOVE IN PRODUCTION)
// This is for testing purposes only - allows setting user role
router.post('/debug/set-role', async (req, res) => {
  try {
    const { userId, role } = req.body;

    if (!userId || !role) {
      return res.status(400).json({ message: 'userId and role required' });
    }

    if (!['jobseeker', 'recruiter'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const user = await User.findByIdAndUpdate(userId, { role }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.json({
      message: `User ${user.email} role updated to ${role}`,
      user: user.toJSON()
    });
  } catch (err) {
    console.error('[Debug Set Role Error]', err.message);
    res.status(500).json({ message: err.message });
  }
});

// DEBUG ENDPOINT: List all users
// This is for testing purposes only
router.get('/debug/users', async (req, res) => {
  try {
    const users = await User.find().select('_id name email role jobsPosted createdAt');
    res.json({ users, total: users.length });
  } catch (err) {
    console.error('[Debug Users Error]', err.message);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
