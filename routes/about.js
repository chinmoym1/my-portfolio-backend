const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const About = require('../models/About'); 

// Get the profile (about me) data
router.get('/', async (req, res) => {
    try {
        // Find the single profile document
        const profile = await About.findOne();
        res.json(profile);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update the resume link
router.post('/', authenticate, async (req, res) => {
    try {
        const { resumeLink } = req.body;
        // Use findOneAndUpdate to find and update the existing profile
        const updatedProfile = await About.findOneAndUpdate({}, { resumeLink }, { new: true, upsert: true });
        res.json(updatedProfile);
    } catch (err) {
        res.status(400).json({ message: 'Bad Request: ' + err.message });
    }
});

// POST route to create/update the profile (protected)
router.post('/', authenticate, async (req, res) => {
    try {
        const { name, title, description, profileImage, resumeLink } = req.body;
        
        const updatedProfile = await About.findOneAndUpdate(
            {}, 
            { name, title, description, profileImage, resumeLink }, 
            { new: true, upsert: true }
        );
        res.json(updatedProfile);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT to update the profile by ID (protected)
// This is useful if you have multiple profiles or want to update a specific one
router.put('/:id', authenticate, async (req, res) => {
    try {
        const updatedProfile = await About.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedProfile) return res.status(404).json({ message: 'Profile not found' });
        res.json(updatedProfile);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE the profile by ID (protected)
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const deletedProfile = await About.findByIdAndDelete(req.params.id);
        if (!deletedProfile) return res.status(404).json({ message: 'Profile not found' });
        res.json({ message: 'Profile deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;