const express = require('express');
const Company = require('../models/Company');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

// @route   POST /api/company
// @desc    Create or Update company for logged in user
// @access  Private
router.post('/', protect, async (req, res) => {
    const userId = req.user.id;
    const companyData = req.body;

    try {
        let company = await Company.findOne({ createdBy: userId });

        if (company) {
            // Update existing
            company = await Company.findOneAndUpdate(
                { createdBy: userId },
                { ...companyData },
                { new: true }
            );
        } else {
            // Create new
            company = await Company.create({
                ...companyData,
                createdBy: userId
            });

            // Link to user if not already linked
            await User.findByIdAndUpdate(userId, { companyId: company._id });
        }

        res.json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});


// @route   GET /api/company
// @desc    Get current user's company details
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const company = await Company.findOne({ createdBy: req.user.id });
        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }
        res.json(company);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
