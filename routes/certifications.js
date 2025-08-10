const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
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
router.post('/', authenticate, async (req, res) => {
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

// PUT to update an existing certification by ID (protected)
router.put('/:id', authenticate, async (req, res) => {
    try {
        const updatedCertification = await Certification.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedCertification) return res.status(404).json({ message: 'Certification not found' });
        res.json(updatedCertification);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE a certification by ID (protected)
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const deletedCertification = await Certification.findByIdAndDelete(req.params.id);
        if (!deletedCertification) return res.status(404).json({ message: 'Certification not found' });
        res.json({ message: 'Certification deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;