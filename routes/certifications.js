const express = require('express');
const router = express.Router();
const Certification = require('../models/Certification');

// GET all certifications
router.get('/', async (req, res) => {
    try {
        const certifications = await Certification.find();
        res.json(certifications);
    } catch (err) {
        console.error('Error fetching certifications:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// POST a new certification or multiple certifications
router.post('/', async (req, res) => {
    try {
        const certificationsData = req.body;
        
        if (Array.isArray(certificationsData)) {
            const newCertifications = await Certification.insertMany(certificationsData);
            res.status(201).json(newCertifications);
        } else {
            const newCertification = new Certification(certificationsData);
            await newCertification.save();
            res.status(201).json(newCertification);
        }
    } catch (err) {
        console.error('Error adding certifications:', err);
        res.status(400).json({ message: 'Bad Request: ' + err.message });
    }
});

module.exports = router;