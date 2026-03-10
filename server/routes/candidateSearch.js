const express = require('express');
const User = require('../models/User');
const { verifyToken } = require('../middleware/auth');
const { parseAndExecuteBooleanSearch } = require('../utils/booleanSearchParser');

const router = express.Router();

/**
 * Advanced Candidate Search
 * Supports all filters: basic info, skills, education, salary, availability, work preferences, activity
 */
router.post('/advanced-search', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (!recruiter || recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can search candidates' });
    }

    const {
      // Basic filters
      keyword,
      booleanSearch,
      name,
      minExperience,
      maxExperience,
      currentCompany,
      industry,

      // Location
      currentLocation,
      preferredLocation,
      willingToRelocate,

      // Skills filters
      mandatorySkills,
      optionalSkills,
      programmingLanguages,
      frameworks,
      tools,
      minSkillYears,

      // Education
      degree,
      specialization,
      university,
      certifications,

      // Salary
      minSalary,
      maxSalary,
      salaryNegotiable,

      // Availability
      noticePeriod,
      immediateJoiner,
      activeLooking,
      openToOpportunities,

      // Work Preferences
      workMode,
      preferredShift,

      // Activity
      recentlyActive,
      minProfileCompleteness,
      lastUpdatedDays,

      // Pagination & Sorting
      page = 1,
      limit = 20,
      sortBy = 'relevance',
      order = -1
    } = req.body;

    // Build query
    const query = { role: 'jobseeker', isActive: true };

    // Basic filters
    if (name) query.name = new RegExp(name, 'i');
    if (currentCompany) query.currentCompany = new RegExp(currentCompany, 'i');
    if (industry) query.industry = new RegExp(industry, 'i');

    // Experience filters
    if (minExperience) query.totalExperienceYears = { $gte: minExperience };
    if (maxExperience) {
      query.totalExperienceYears = query.totalExperienceYears || {};
      query.totalExperienceYears.$lte = maxExperience;
    }

    // Location filters
    if (currentLocation) query.currentLocation = new RegExp(currentLocation, 'i');
    if (preferredLocation) query.preferredLocations = preferredLocation;
    if (willingToRelocate !== undefined) query.willingToRelocate = willingToRelocate;

    // Skills filters
    if (programmingLanguages && programmingLanguages.length > 0) {
      query.programmingLanguages = { $in: programmingLanguages };
    }
    if (frameworks && frameworks.length > 0) {
      query.frameworks = { $in: frameworks };
    }
    if (tools && tools.length > 0) {
      query.tools = { $in: tools };
    }

    // Mandatory skills (all must match)
    if (mandatorySkills && mandatorySkills.length > 0) {
      query.skills = { $all: mandatorySkills };
    }

    // Optional skills (at least one must match)
    if (optionalSkills && optionalSkills.length > 0) {
      // If we have mandatory skills, we need to use $and to combine both conditions
      if (mandatorySkills && mandatorySkills.length > 0) {
        query.$and = query.$and || [];
        query.$and.push({
          skills: { $in: optionalSkills }
        });
      } else {
        query.skills = { $in: optionalSkills };
      }
    }

    // Education filters
    if (degree) {
      query['education.degree'] = degree;
    }
    if (specialization) {
      query['education.field'] = new RegExp(specialization, 'i');
    }
    if (university) {
      query['education.school'] = new RegExp(university, 'i');
    }

    // Certifications filter
    if (certifications && certifications.length > 0) {
      query['certifications.name'] = { $in: certifications };
    }

    // Salary filters
    if (minSalary) {
      query.expectedSalary = { $gte: minSalary };
    }
    if (maxSalary) {
      query.expectedSalary = query.expectedSalary || {};
      query.expectedSalary.$lte = maxSalary;
    }
    if (salaryNegotiable !== undefined) {
      query.salaryNegotiable = salaryNegotiable;
    }

    // Availability filters
    if (noticePeriod) {
      query.noticePeriod = noticePeriod;
    }
    if (immediateJoiner) {
      query.isImmediateJoiner = true;
    }
    if (activeLooking !== undefined) {
      query.activeLookingForJob = activeLooking;
    }
    if (openToOpportunities !== undefined) {
      query.openToOpportunities = openToOpportunities;
    }

    // Work Preferences
    if (workMode) {
      query.workMode = workMode;
    }
    if (preferredShift) {
      query.preferredShift = preferredShift;
    }

    // Activity filters
    if (minProfileCompleteness) {
      query.profileCompleteness = { $gte: minProfileCompleteness };
    }
    if (lastUpdatedDays) {
      const daysAgo = new Date(Date.now() - lastUpdatedDays * 24 * 60 * 60 * 1000);
      query.profileLastUpdated = { $gte: daysAgo };
    }
    if (recentlyActive) {
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      query.lastLoginDate = { $gte: sevenDaysAgo };
    }

    // Determine sort field
    let sortObj = {};
    switch (sortBy) {
      case 'relevance':
        sortObj = { profileCompleteness: -1, totalExperienceYears: -1 };
        break;
      case 'experience':
        sortObj = { totalExperienceYears: order };
        break;
      case 'salary':
        sortObj = { expectedSalary: order };
        break;
      case 'recent':
        sortObj = { profileLastUpdated: order };
        break;
      default:
        sortObj = { profileCompleteness: -1 };
    }

    const skip = (page - 1) * limit;

    // NOTE: Boolean search and minSkillYears filters cannot be applied in database query
    // They require document-level data access. We must:
    // 1. Fetch candidates (with pagination)
    // 2. Apply post-filters
    // 3. Return accurate results
    // This is a limitation - ideally these would be indexed/searchable in DB

    let candidates = await User.find(query)
      .select('-password')
      .sort(sortObj)
      .lean();

    // Apply post-query filters BEFORE pagination for accurate counts
    if (booleanSearch && booleanSearch.trim()) {
      candidates = candidates.filter(c =>
        c.resumeContent && parseAndExecuteBooleanSearch(c.resumeContent, booleanSearch)
      );
    }

    if (minSkillYears) {
      candidates = candidates.filter(c => {
        if (!c.skillsWithExperience) return false;
        return c.skillsWithExperience.some(s => s.yearsOfExperience >= minSkillYears);
      });
    }

    // NOW apply pagination to filtered results
    const total = candidates.length;
    const paginatedCandidates = candidates.slice(skip, skip + parseInt(limit));

    res.json({
      candidates: paginatedCandidates,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit),
      warning: booleanSearch || minSkillYears ? 'Client-side filters applied - results may be slower' : null
    });
  } catch (err) {
    console.error('Advanced search error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

/**
 * Get search filters metadata (for UI population)
 */
router.get('/search-filters', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (!recruiter || recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Aggregate unique values from database for filter dropdowns
    const industries = await User.distinct('industry', { role: 'jobseeker' });
    const locations = await User.distinct('currentLocation', { role: 'jobseeker' });
    const skills = await User.distinct('skills', { role: 'jobseeker' });
    const languages = await User.distinct('programmingLanguages', { role: 'jobseeker' });
    const frameworks = await User.distinct('frameworks', { role: 'jobseeker' });

    res.json({
      industries: industries.filter(Boolean),
      locations: locations.filter(Boolean),
      skills: skills.filter(Boolean),
      programmingLanguages: languages.filter(Boolean),
      frameworks: frameworks.filter(Boolean),
      degrees: ['Bachelor', 'Master', 'PhD', 'Diploma', 'Certification'],
      noticePeriods: ['Immediate', '15 days', '30 days', '60 days', '90 days'],
      workModes: ['Remote', 'Hybrid', 'Onsite', 'Flexible'],
      shifts: ['Morning', 'Evening', 'Night', 'Flexible']
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * Save search for later use
 */
router.post('/save-search', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (!recruiter || recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { searchName, searchFilters } = req.body;

    if (!recruiter.savedSearches) recruiter.savedSearches = [];
    recruiter.savedSearches.push({
      name: searchName,
      filters: searchFilters,
      createdAt: new Date()
    });

    await recruiter.save();
    res.json({ message: 'Search saved', searches: recruiter.savedSearches });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * Get saved searches
 */
router.get('/saved-searches', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId).select('savedSearches');
    res.json({ searches: recruiter.savedSearches || [] });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * Skill Autocomplete - suggest skills based on partial input
 */
router.get('/skills-autocomplete', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (!recruiter || recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { q = '' } = req.query;
    const query = q.toLowerCase().trim();

    // Fetch all unique skills from jobseeker profiles
    const allSkills = await User.distinct('skills', { role: 'jobseeker', skills: { $exists: true, $ne: [] } });

    // Filter and sort by relevance: exact prefix match first, then contains
    const prefixMatches = allSkills
      .filter(skill => skill && skill.toLowerCase().startsWith(query))
      .sort();

    const containsMatches = allSkills
      .filter(skill => skill && skill.toLowerCase().includes(query) && !skill.toLowerCase().startsWith(query))
      .sort();

    const suggestions = [...prefixMatches, ...containsMatches].slice(0, 20); // Limit to 20 suggestions

    res.json({ suggestions });
  } catch (err) {
    console.error('Skills autocomplete error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

/**
 * Programming Languages Autocomplete
 */
router.get('/languages-autocomplete', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (!recruiter || recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { q = '' } = req.query;
    const query = q.toLowerCase().trim();

    const allLanguages = await User.distinct('programmingLanguages', { role: 'jobseeker', programmingLanguages: { $exists: true, $ne: [] } });

    const prefixMatches = allLanguages
      .filter(lang => lang && lang.toLowerCase().startsWith(query))
      .sort();

    const containsMatches = allLanguages
      .filter(lang => lang && lang.toLowerCase().includes(query) && !lang.toLowerCase().startsWith(query))
      .sort();

    const suggestions = [...prefixMatches, ...containsMatches].slice(0, 20);

    res.json({ suggestions });
  } catch (err) {
    console.error('Languages autocomplete error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

/**
 * Get Candidate Profile (by ID)
 */
router.get('/candidate/:candidateId', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (!recruiter || recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can view candidates' });
    }

    const candidate = await User.findById(req.params.candidateId)
      .select('-password -mfaSecret')
      .lean();

    if (!candidate || candidate.role !== 'jobseeker') {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    res.json(candidate);
  } catch (err) {
    console.error('Get candidate error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

/**
 * Save/Unsave Candidate
 */
router.post('/candidate/:candidateId/save', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (!recruiter || recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can save candidates' });
    }

    const candidate = await User.findById(req.params.candidateId);
    if (!candidate || candidate.role !== 'jobseeker') {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    // Initialize savedCandidates if not present
    if (!recruiter.savedCandidates) recruiter.savedCandidates = [];

    const candidateIdStr = req.params.candidateId;
    const index = recruiter.savedCandidates.findIndex(c => c.toString() === candidateIdStr);

    if (index > -1) {
      // Already saved, remove
      recruiter.savedCandidates.splice(index, 1);
      await recruiter.save();
      return res.json({ message: 'Candidate removed from saved', saved: false });
    } else {
      // Not saved, add
      recruiter.savedCandidates.push(req.params.candidateId);
      await recruiter.save();
      return res.json({ message: 'Candidate saved', saved: true });
    }
  } catch (err) {
    console.error('Save candidate error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

/**
 * Send Invite to Candidate
 */
router.post('/candidate/:candidateId/invite', verifyToken, async (req, res) => {
  try {
    const recruiter = await User.findById(req.userId);
    if (!recruiter || recruiter.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can invite' });
    }

    const candidate = await User.findById(req.params.candidateId);
    if (!candidate || candidate.role !== 'jobseeker') {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    const { jobId, message } = req.body;
    if (!jobId) {
      return res.status(400).json({ message: 'jobId is required' });
    }

    // Initialize invitations if not present
    if (!candidate.invitations) candidate.invitations = [];

    const inviteObj = {
      from: recruiter._id,
      fromName: recruiter.name,
      fromEmail: recruiter.email,
      jobId: jobId,
      message: message || 'You are invited to apply',
      sentAt: new Date(),
      status: 'pending', // pending, accepted, rejected
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // Expires in 7 days
    };

    candidate.invitations.push(inviteObj);
    await candidate.save();

    // Log activity on recruiter side
    if (!recruiter.sentInvites) recruiter.sentInvites = [];
    recruiter.sentInvites.push({
      to: candidate._id,
      toName: candidate.name,
      jobId: jobId,
      sentAt: new Date()
    });
    await recruiter.save();

    res.json({ message: 'Invite sent successfully', invitation: inviteObj });
  } catch (err) {
    console.error('Send invite error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

/**
 * Get Recruiter's Saved Candidates
 */
router.get('/saved-candidates', verifyToken, async (req, res) => {
  try {
    // Use req.user.role that was already verified by middleware
    if (req.user.role !== 'recruiter') {
      return res.status(403).json({ message: 'Only recruiters can access' });
    }

    const recruiter = await User.findById(req.userId).select('savedCandidates');
    const savedIds = recruiter?.savedCandidates || [];
    const candidates = await User.find({ _id: { $in: savedIds }, role: 'jobseeker' })
      .select('-password')
      .lean();

    res.json({ candidates, total: candidates.length });
  } catch (err) {
    console.error('Get saved candidates error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
