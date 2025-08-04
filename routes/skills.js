const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');

// POST route to add new skills (single or multiple)
router.post('/', async (req, res) => {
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
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
