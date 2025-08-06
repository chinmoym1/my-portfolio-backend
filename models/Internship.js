const mongoose = require('mongoose');

const InternshipSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    duration: String,
    description: String,
    responsibilities: [String] // Array of strings for bullet points
});

module.exports = mongoose.model('Internship', InternshipSchema);