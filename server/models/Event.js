const mongoose = require('mongoose');
const { Schema } = mongoose;

const eventSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    // --- NEW FIELD ADDED ---
    category: {
        type: String,
        required: true,
        enum: ['Music', 'Tech', 'Sports', 'Art', 'Food'] // Optional: only allows these values
    },
    date: {
        type: Date,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    // We can add a reference to the user who created the event later
    // createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true }); // This automatically adds createdAt and updatedAt fields

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;