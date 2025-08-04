const mongoose = require('mongoose');

const CertificationSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    issuer: {
        type: String,
        required: true
    },
    date: String,
    link: String,
    imageUrl: String,
});

module.exports = mongoose.model('Certification', CertificationSchema);