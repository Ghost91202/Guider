const express = require('express');
const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// recruiters can search for job seekers by various criteria
router.get('/', verifyToken, async (req, res) => {
  try {
    const requestingUser = await User.findById(req.userId);
    if (!requestingUser || requestingUser.role !== 'recruiter') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, skills, location, title } = req.query;
    const query = { role: 'jobseeker' };
    if (name) query.name = new RegExp(name, 'i');
    if (location) query.location = new RegExp(location, 'i');
    if (title) query.title = new RegExp(title, 'i');
    if (skills) {
      const list = skills.split(',').map(s => s.trim()).filter(Boolean);
      if (list.length) query.skills = { $in: list };
    }

    let users = await User.find(query).select('-password');

    // optional experience-years filter
    if (req.query.minYears) {
      const minYears = parseFloat(req.query.minYears);
      if (!isNaN(minYears)) {
        users = users.filter((u) => {
          let totalMonths = 0;
          (u.experience || []).forEach((exp) => {
            const start = exp.startDate ? new Date(exp.startDate) : null;
            const end = exp.endDate ? new Date(exp.endDate) : new Date();
            if (start && end && end > start) {
              totalMonths += (end - start) / (1000 * 60 * 60 * 24 * 30);
            }
          });
          return totalMonths / 12 >= minYears;
        });
      }
    }
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
