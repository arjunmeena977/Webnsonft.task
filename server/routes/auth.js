const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Company = require('../models/Company');
const mongoose = require('mongoose');
const router = express.Router();

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
        expiresIn: '30d',
    });
};

// Middleware to check DB connection
const checkDbConnection = (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ message: 'Database not connected. Please start MongoDB.' });
    }
    next();
};

// @route   POST /api/auth/register
// @desc    Register user and create company
// @access  Public
router.post('/register', checkDbConnection, async (req, res) => {
    // 1. INPUT VALIDATION
    const { user: userDetails, company: companyDetails } = req.body;

    if (!userDetails || !userDetails.email || !userDetails.password || !companyDetails) {
        return res.status(400).json({ message: 'Missing required fields (Email/Password/Company)' });
    }

    try {
        // Check if user exists
        const userExists = await User.findOne({ email: userDetails.email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create User
        const user = await User.create({
            email: userDetails.email,
            password: userDetails.password,
        });

        if (user) {
            // Create Company linked to User
            const company = await Company.create({
                ...companyDetails,
                createdBy: user._id,
            });

            // Link company to user
            user.companyId = company._id;
            await user.save();

            res.status(201).json({
                _id: user._id,
                email: user.email,
                companyId: company._id,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/auth/login
// @desc    Auth user & get token
// @access  Public
router.post('/login', checkDbConnection, async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email }).populate('companyId');

        if (user && (await user.comparePassword(password))) {
            res.json({
                _id: user._id,
                email: user.email,
                companyId: user.companyId ? user.companyId._id : null,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
