const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking.js');
const { protect } = require('../middleware/authMiddleware.js'); // 1. Import our middleware

// --- Route to CREATE a new booking (Now Secured) ---
// Method: POST, URL: /api/bookings
router.post('/', protect, async (req, res) => { // 2. Add 'protect' middleware
    try {
        const newBooking = new Booking({
            event: req.body.eventId,
            user: req.user.id, // 3. Get user ID from the middleware, not the body
        });
        const savedBooking = await newBooking.save();
        res.status(201).json(savedBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// --- NEW ROUTE: Get all bookings for the logged-in user ---
// Method: GET, URL: /api/bookings/my-bookings
router.get('/my-bookings', protect, async (req, res) => { // 4. Use 'protect' middleware
    try {
        // Find bookings that belong to the user ID from the token
        const bookings = await Booking.find({ user: req.user.id })
            .populate('event', 'title date location'); // 5. Also fetch details of the booked event

        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;