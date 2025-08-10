const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Skill = require('../models/Skill');

// GET route to fetch all skills (public)
router.get('/', async (req, res) => {
    try {
        const skills = await Skill.find();
        res.json(skills);
    } catch (err) {
        console.error('Error fetching skills:', err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

// POST route to add new skills (single or multiple)
router.post('/', authenticate, async (req, res) => {
    try {
        const skillsData = req.body;

        if (Array.isArray(skillsData)) {
            // If the request body is an array, insert all documents
            const newSkills = await Skill.insertMany(skillsData);
            res.status(201).json(newSkills);
        } else {
            // If it's a single object, save it as a single document
            const { name, description } = skillsData;
            const newSkill = new Skill({ name, description });
            await newSkill.save();
            res.status(201).json(newSkill);
        }
    } catch (err) {
        console.error('Error adding skills:', err);
        res.status(400).json({ message: 'Bad Request: ' + err.message });
    }
});

// PUT to update an existing skill by ID (protected)
router.put('/:id', authenticate, async (req, res) => {
    try {
        const updatedSkill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedSkill) return res.status(404).json({ message: 'Skill not found' });
        res.json(updatedSkill);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE a skill by ID (protected)
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const deletedSkill = await Skill.findByIdAndDelete(req.params.id);
        if (!deletedSkill) return res.status(404).json({ message: 'Skill not found' });
        res.json({ message: 'Skill deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
