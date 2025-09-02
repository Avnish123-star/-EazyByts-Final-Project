const express = require('express');
const router = express.Router();
const User = require('../models/User.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); // Import JWT package

// API Endpoint for User Registration
// Route: POST /api/users/register
router.post('/register', async (req, res) => {
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);

        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: hashedPassword
        });

        const savedUser = await newUser.save();
        res.status(201).json(savedUser);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// --- NEW CODE: API Endpoint for User Login ---
// Route: POST /api/users/login
router.post('/login', async (req, res) => {
    try {
        // 1. Check if user with given email exists
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            return res.status(404).json({ message: "User not found!" });
        }

        // 2. Compare the provided password with the stored hashed password
        const isPasswordCorrect = await bcrypt.compare(req.body.password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Wrong password!" });
        }

        // 3. If password is correct, create a JWT
        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '1h' } // Token expires in 1 hour
        );

        // Separate password from other user details
        const { password, ...otherDetails } = user._doc;

        // Send back user details (without password) and the token
        res.status(200).json({ details: { ...otherDetails }, token });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


module.exports = router;