const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Internship = require('../models/Internship');

// GET all internship entries
router.get('/', async (req, res) => {
    try {
        const internships = await Internship.find();
        res.json(internships);
    } catch (err) {
        console.error('Error fetching internships:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// POST a new internship entry or multiple entries
router.post('/', authenticate, async (req, res) => {
    try {
        const internshipsData = req.body;
        
        if (Array.isArray(internshipsData)) {
            const newInternships = await Internship.insertMany(internshipsData);
            res.status(201).json(newInternships);
        } else {
            const newInternship = new Internship(internshipsData);
            await newInternship.save();
            res.status(201).json(newInternship);
        }
    } catch (err) {
        console.error('Error adding internships:', err);
        res.status(400).json({ message: 'Bad Request: ' + err.message });
    }
});

// PUT to update an existing internship entry by ID (protected)
router.put('/:id', authenticate, async (req, res) => {
    try {
        const updatedInternship = await Internship.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedInternship) return res.status(404).json({ message: 'Internship not found' });
        res.json(updatedInternship);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE an internship entry by ID (protected)
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const deletedInternship = await Internship.findByIdAndDelete(req.params.id);
        if (!deletedInternship) return res.status(404).json({ message: 'Internship not found' });
        res.json({ message: 'Internship deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;