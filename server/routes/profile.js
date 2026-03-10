const express = require('express');
const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');
const path = require('path');
const fs = require('fs');
const { calculateProfileCompletion } = require('../utils/profileCompletion');

const router = express.Router();

// GET user profile (root endpoint)
router.get('/', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET user profile (me endpoint - kept for backward compatibility)
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT update user profile
router.put('/', verifyToken, async (req, res) => {
  try {
    const userId = req.userId;
    let updateData = {};

    // Handle all possible profile fields
    const fields = [
      'title', 'bio', 'location', 'name', 'email', 'phone',
      'currentCompany', 'currentJobTitle', 'previousCompany', 'industry',
      'currentLocation', 'preferredLocations', 'willingToRelocate',
      'totalExperienceYears', 'relevantExperienceYears',
      'currentSalary', 'expectedSalary', 'currency', 'salaryNegotiable',
      'noticePeriod', 'isImmediateJoiner', 'activeLookingForJob', 'openToOpportunities',
      'workMode', 'preferredShift',
      'githubProfile', 'linkedinProfile', 'portfolioWebsite',
      'numberOfJobChanges', 'managementExperience', 'teamSizeManaged',
      'companyName', 'companyWebsite', 'company'
    ];

    // Copy simple fields
    fields.forEach(field => {
      if (req.body[field] !== undefined && req.body[field] !== null && req.body[field] !== '') {
        updateData[field] = req.body[field];
      }
    });

    // Handle array fields - they come as stringified JSON from FormData
    if (req.body.experience) {
      try {
        updateData.experience = typeof req.body.experience === 'string'
          ? JSON.parse(req.body.experience)
          : req.body.experience;
      } catch (e) {
        console.error('Error parsing experience:', e);
        updateData.experience = [];
      }
    }

    if (req.body.education) {
      try {
        updateData.education = typeof req.body.education === 'string'
          ? JSON.parse(req.body.education)
          : req.body.education;
      } catch (e) {
        console.error('Error parsing education:', e);
        updateData.education = [];
      }
    }

    if (req.body.skills) {
      try {
        updateData.skills = typeof req.body.skills === 'string'
          ? JSON.parse(req.body.skills)
          : req.body.skills;
      } catch (e) {
        console.error('Error parsing skills:', e);
        updateData.skills = [];
      }
    }

    if (req.body.skillsWithExperience) {
      try {
        updateData.skillsWithExperience = typeof req.body.skillsWithExperience === 'string'
          ? JSON.parse(req.body.skillsWithExperience)
          : req.body.skillsWithExperience;
      } catch (e) {
        console.error('Error parsing skillsWithExperience:', e);
        updateData.skillsWithExperience = [];
      }
    }

    if (req.body.certifications) {
      try {
        updateData.certifications = typeof req.body.certifications === 'string'
          ? JSON.parse(req.body.certifications)
          : req.body.certifications;
      } catch (e) {
        console.error('Error parsing certifications:', e);
        updateData.certifications = [];
      }
    }

    // Note: File uploads handled via multer are in req.files
    // For now, we're storing file metadata in localStorage on frontend
    // In production, you'd handle file storage separately

    // Ensure arrays are set, not skipped
    if (!updateData.experience) updateData.experience = [];
    if (!updateData.education) updateData.education = [];
    if (!updateData.skills) updateData.skills = [];

    // Update timestamps
    updateData.profileLastUpdated = new Date();

    // Find the current user first to calculate profile completion
    const currentUser = await User.findById(userId);
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Merge old data with new data to get complete picture
    const mergedUser = { ...currentUser.toObject(), ...updateData };

    // Calculate profile completion (if function exists)
    try {
      updateData.profileCompleteness = calculateProfileCompletion(mergedUser);
    } catch (e) {
      console.warn('Could not calculate profile completion:', e.message);
      updateData.profileCompleteness = 0;
    }

    // Update user with all the data
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true }).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    console.log('[Profile Update] User', userId, 'updated with:', Object.keys(updateData));

    res.json({
      message: 'Profile updated successfully',
      user: updatedUser
    });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});


module.exports = router;
