const express = require('express');
const router = express.Router();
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
router.post('/', async (req, res) => {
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

module.exports = router;