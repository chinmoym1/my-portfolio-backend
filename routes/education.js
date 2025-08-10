const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Education = require('../models/Education');

// GET all education entries
router.get('/', async (req, res) => {
    try {
        const education = await Education.find();
        res.json(education);
    } catch (err) {
        console.error('Error fetching education data:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// POST a new education entry or multiple entries
router.post('/', authenticate, async (req, res) => {
    try {
        const educationData = req.body;
        
        if (Array.isArray(educationData)) {
            // If the request body is an array, insert all documents
            const newEducation = await Education.insertMany(educationData);
            res.status(201).json(newEducation);
        } else {
            // If it's a single object, save it as a single document
            const newEducation = new Education(educationData);
            await newEducation.save();
            res.status(201).json(newEducation);
        }
    } catch (err) {
        console.error('Error adding education entry:', err);
        res.status(400).json({ message: 'Bad Request: ' + err.message });
    }
});

// PUT to update an existing education entry by ID (protected)
router.put('/:id', authenticate, async (req, res) => {
    try {
        const updatedEducation = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedEducation) return res.status(404).json({ message: 'Education entry not found' });
        res.json(updatedEducation);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE an education entry by ID (protected)
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const deletedEducation = await Education.findByIdAndDelete(req.params.id);
        if (!deletedEducation) return res.status(404).json({ message: 'Education entry not found' });
        res.json({ message: 'Education entry deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
