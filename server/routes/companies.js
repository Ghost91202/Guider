const express = require('express');
const Company = require('../models/Company');

const router = express.Router();

router.get('/', async (req, res) => {
	try {
		const companies = await Company.find().populate('createdBy');
		res.json(companies);
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

router.post('/', async (req, res) => {
	try {
		const company = new Company(req.body);
		await company.save();
		res.status(201).json(company);
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

// get single company by id
router.get('/:id', async (req, res) => {
	try {
		const company = await Company.findById(req.params.id).populate('createdBy');
		if (!company) return res.status(404).json({ message: 'Company not found' });
		res.json(company);
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

// allow authenticated user to join a company (updates profile)
router.post('/:id/join', require('../middleware/auth').verifyToken, async (req, res) => {
	try {
		const company = await Company.findById(req.params.id);
		if (!company) return res.status(404).json({ message: 'Company not found' });
		const User = require('../models/User');
		const user = await User.findById(req.userId);
		if (!user) return res.status(404).json({ message: 'User not found' });
		user.companyName = company.name;
		user.company = company._id;
		await user.save();
		res.json({ message: 'Joined company', user });
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
});

module.exports = router;
