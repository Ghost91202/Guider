const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const CandidateProfile = require('../models/CandidateProfile');
const User = require('../models/User');

// ==================== GET METHODS ====================

// GET candidate profile
router.get('/', verifyToken, async (req, res) => {
  try {
    let profile = await CandidateProfile.findOne({ userId: req.userId });

    if (!profile) {
      // Create default profile if it doesn't exist
      const user = await User.findById(req.userId);
      profile = new CandidateProfile({
        userId: req.userId,
        fullName: user.name,
        email: user.email,
        phone: user.phone,
      });
      await profile.save();
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET profile completion percentage
router.get('/completion', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });

    if (!profile) {
      return res.json({ completion: 0, missing: ['all sections'] });
    }

    let completion = 0;
    let checks = [];

    // Check each section
    if (profile.fullName && profile.email && profile.phone) checks.push(5);
    if (profile.currentRole && profile.yearsOfExperience) checks.push(5);
    if (profile.skills && profile.skills.length > 0) checks.push(15);
    if (profile.education && profile.education.length > 0) checks.push(15);
    if (profile.workExperience && profile.workExperience.length > 0) checks.push(20);
    if (profile.projects && profile.projects.length > 0) checks.push(10);
    if (profile.resumeFile) checks.push(10);
    if (profile.linkedinUrl || profile.githubUrl || profile.portfolioUrl) checks.push(5);

    completion = checks.reduce((a, b) => a + b, 0);

    const missing = [];
    if (!profile.fullName || !profile.email) missing.push('Personal Information');
    if (!profile.currentRole) missing.push('Current Role');
    if (!profile.skills || profile.skills.length === 0) missing.push('Skills');
    if (!profile.education || profile.education.length === 0) missing.push('Education');
    if (!profile.workExperience || profile.workExperience.length === 0) missing.push('Work Experience');
    if (!profile.resumeFile) missing.push('Resume');

    res.json({ completion: Math.min(completion, 100), missing });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== UPDATE METHODS ====================

// UPDATE basic profile information
router.put('/', verifyToken, async (req, res) => {
  try {
    const {
      fullName,
      phone,
      profilePhoto,
      currentRole,
      yearsOfExperience,
      preferredJobType,
      preferredLocations,
      expectedSalary,
      salaryCurrency,
      jobSearchStatus,
      noticeperiod,
      linkedinUrl,
      githubUrl,
      portfolioUrl,
      personalWebsite,
    } = req.body;

    let profile = await CandidateProfile.findOne({ userId: req.userId });

    if (!profile) {
      profile = new CandidateProfile({ userId: req.userId });
    }

    // Update fields
    if (fullName) profile.fullName = fullName;
    if (phone) profile.phone = phone;
    if (profilePhoto) profile.profilePhoto = profilePhoto;
    if (currentRole) profile.currentRole = currentRole;
    if (yearsOfExperience !== undefined) profile.yearsOfExperience = yearsOfExperience;
    if (preferredJobType) profile.preferredJobType = preferredJobType;
    if (preferredLocations) profile.preferredLocations = preferredLocations;
    if (expectedSalary !== undefined) profile.expectedSalary = expectedSalary;
    if (salaryCurrency) profile.salaryCurrency = salaryCurrency;
    if (jobSearchStatus) profile.jobSearchStatus = jobSearchStatus;
    if (noticeperiod !== undefined) profile.noticeperiod = noticeperiod;
    if (linkedinUrl) profile.linkedinUrl = linkedinUrl;
    if (githubUrl) profile.githubUrl = githubUrl;
    if (portfolioUrl) profile.portfolioUrl = portfolioUrl;
    if (personalWebsite) profile.personalWebsite = personalWebsite;

    profile.lastProfileUpdate = new Date();
    await profile.save();

    res.json({ message: 'Profile updated successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== SKILLS ====================

// ADD skill
router.post('/skills', verifyToken, async (req, res) => {
  try {
    const { skillName, proficiencyLevel, yearsOfExperience } = req.body;

    if (!skillName) {
      return res.status(400).json({ error: 'Skill name is required' });
    }

    let profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      profile = new CandidateProfile({ userId: req.userId });
    }

    // Check if skill already exists
    const existingSkill = profile.skills.findIndex(s => s.skillName.toLowerCase() === skillName.toLowerCase());

    if (existingSkill !== -1) {
      return res.status(400).json({ error: 'Skill already exists' });
    }

    profile.skills.push({
      skillName,
      proficiencyLevel: proficiencyLevel || 'intermediate',
      yearsOfExperience: yearsOfExperience || 0,
    });

    await profile.save();
    res.json({ message: 'Skill added successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE skill
router.put('/skills/:skillName', verifyToken, async (req, res) => {
  try {
    const { proficiencyLevel, yearsOfExperience } = req.body;

    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const skill = profile.skills.find(s => s.skillName.toLowerCase() === req.params.skillName.toLowerCase());
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    if (proficiencyLevel) skill.proficiencyLevel = proficiencyLevel;
    if (yearsOfExperience !== undefined) skill.yearsOfExperience = yearsOfExperience;

    await profile.save();
    res.json({ message: 'Skill updated successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE skill
router.delete('/skills/:skillName', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    profile.skills = profile.skills.filter(s => s.skillName.toLowerCase() !== req.params.skillName.toLowerCase());
    await profile.save();

    res.json({ message: 'Skill deleted successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== EXPERIENCE ====================

// ADD work experience
router.post('/experience', verifyToken, async (req, res) => {
  try {
    const { company, role, startDate, endDate, currentlyWorking, description, technologies } = req.body;

    if (!company || !role) {
      return res.status(400).json({ error: 'Company and role are required' });
    }

    let profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      profile = new CandidateProfile({ userId: req.userId });
    }

    profile.workExperience.push({
      company,
      role,
      startDate,
      endDate,
      currentlyWorking: currentlyWorking || false,
      description,
      technologies: technologies || [],
    });

    await profile.save();
    res.json({ message: 'Experience added successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE work experience
router.put('/experience/:experienceId', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const experience = profile.workExperience.id(req.params.experienceId);
    if (!experience) {
      return res.status(404).json({ error: 'Experience not found' });
    }

    Object.assign(experience, req.body);
    await profile.save();

    res.json({ message: 'Experience updated successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE work experience
router.delete('/experience/:experienceId', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    profile.workExperience.id(req.params.experienceId).remove();
    await profile.save();

    res.json({ message: 'Experience deleted successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== EDUCATION ====================

// ADD education
router.post('/education', verifyToken, async (req, res) => {
  try {
    const { degree, institution, graduationYear, fieldOfStudy, description } = req.body;

    if (!degree || !institution) {
      return res.status(400).json({ error: 'Degree and institution are required' });
    }

    let profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      profile = new CandidateProfile({ userId: req.userId });
    }

    profile.education.push({
      degree,
      institution,
      graduationYear,
      fieldOfStudy,
      description,
    });

    await profile.save();
    res.json({ message: 'Education added successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE education
router.put('/education/:educationId', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const education = profile.education.id(req.params.educationId);
    if (!education) {
      return res.status(404).json({ error: 'Education not found' });
    }

    Object.assign(education, req.body);
    await profile.save();

    res.json({ message: 'Education updated successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE education
router.delete('/education/:educationId', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    profile.education.id(req.params.educationId).remove();
    await profile.save();

    res.json({ message: 'Education deleted successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== PROJECTS ====================

// ADD project
router.post('/projects', verifyToken, async (req, res) => {
  try {
    const { projectName, description, technologies, startDate, endDate, githubLink, liveLink } = req.body;

    if (!projectName) {
      return res.status(400).json({ error: 'Project name is required' });
    }

    let profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      profile = new CandidateProfile({ userId: req.userId });
    }

    profile.projects.push({
      projectName,
      description,
      technologies: technologies || [],
      startDate,
      endDate,
      githubLink,
      liveLink,
    });

    await profile.save();
    res.json({ message: 'Project added successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE project
router.put('/projects/:projectId', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    const project = profile.projects.id(req.params.projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    Object.assign(project, req.body);
    await profile.save();

    res.json({ message: 'Project updated successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE project
router.delete('/projects/:projectId', verifyToken, async (req, res) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    profile.projects.id(req.params.projectId).remove();
    await profile.save();

    res.json({ message: 'Project deleted successfully', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== AUTO-APPLY SETTINGS ====================

// UPDATE auto-apply settings
router.put('/auto-apply-settings', verifyToken, async (req, res) => {
  try {
    const {
      autoApplyEnabled,
      autoApplyThreshold,
      autoApplyCategories,
      autoApplyPreferredCompanies,
      autoApplyBlacklist,
    } = req.body;

    let profile = await CandidateProfile.findOne({ userId: req.userId });
    if (!profile) {
      profile = new CandidateProfile({ userId: req.userId });
    }

    if (autoApplyEnabled !== undefined) profile.autoApplyEnabled = autoApplyEnabled;
    if (autoApplyThreshold !== undefined) profile.autoApplyThreshold = autoApplyThreshold;
    if (autoApplyCategories) profile.autoApplyCategories = autoApplyCategories;
    if (autoApplyPreferredCompanies) profile.autoApplyPreferredCompanies = autoApplyPreferredCompanies;
    if (autoApplyBlacklist) profile.autoApplyBlacklist = autoApplyBlacklist;

    await profile.save();
    res.json({ message: 'Auto-apply settings updated', profile });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
