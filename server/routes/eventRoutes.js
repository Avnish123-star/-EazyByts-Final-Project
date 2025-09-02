const express = require('express');
const router = express.Router();
const Event = require('../models/Event.js'); // Import the Event model

// --- Route to CREATE a new event ---
// Method: POST, URL: /api/events
router.post('/', async (req, res) => {
    try {
        const newEvent = new Event({
            title: req.body.title,
            description: req.body.description,
            date: req.body.date,
            location: req.body.location,
            price: req.body.price,
            // Don't forget to add the category when creating an event with Postman
            category: req.body.category 
        });

        const savedEvent = await newEvent.save();
        res.status(201).json(savedEvent);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// --- THIS ROUTE HAS BEEN REPLACED ---
// --- Route to GET all events (NOW WITH FILTERING) ---
// Method: GET, URL: /api/events
router.get('/', async (req, res) => {
    const category = req.query.category; // Get category from URL query (e.g., /api/events?category=Music)
    try {
        let filter = {};
        if (category) {
            filter.category = category; // If category exists, add it to our filter object
        }
        const events = await Event.find(filter); // Use the filter object to find events
        res.status(200).json(events);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// --- Route to GET a single event by ID ---
// Method: GET, URL: /api/events/:id
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.status(200).json(event);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
