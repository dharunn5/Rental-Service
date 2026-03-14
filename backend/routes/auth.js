const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Admin = require('../models/admin');
const router = express.Router();

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET;

// User Sign Up
router.post('/signup/user', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'User already exists.' });

        const newUser = new User({ name, email, password });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully.' });
    } catch (err) {
        res.status(500).json({ message: 'Server error.' });
    }
});

// Admin Sign Up
router.post('/signup/admin', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) return res.status(400).json({ message: 'Admin already exists.' });

        const newAdmin = new Admin({ name, email, password });
        await newAdmin.save();
        res.status(201).json({ message: 'Admin registered successfully.' });
    } catch (err) {
        res.status(500).json({ message: 'Server error.' });
    }
});

// User/Admin Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        // Check User
        let user = await User.findOne({ email });
        let role = 'user';
        console.log(user);

        // Check Admin if not User
        if (!user) {
            user = await Admin.findOne({ email });
            role = 'admin';
        }

        if (!user) return res.status(404).json({ message: 'User/Admin not found.' });

        // Validate Password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials.' });

        // Generate Token
        const token = jwt.sign({ id: user._id, role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.status(200).json({ token, role });
    } catch (err) {
        console.error('Error during login:', err);
        res.status(500).json({ message: 'Server error.' });
    }
});

module.exports = router;
