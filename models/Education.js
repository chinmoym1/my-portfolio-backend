const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
    degree: {
        type: String,
        required: true
    },
    institution: {
        type: String,
        required: true
    },
    duration: String,
    grade: String,
});

module.exports = mongoose.model('Education', EducationSchema);