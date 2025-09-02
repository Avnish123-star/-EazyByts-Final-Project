const mongoose = require('mongoose');
const { Schema } = mongoose;

const bookingSchema = new Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event', // This creates a link to our Event model
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',  // This creates a link to our User model
        required: true
    }
    // We can add more details like number of tickets later
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;