const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Project = require('../models/Project');
const Skill = require('../models/Skill');

router.get('/', async (req, res) => {
    try {
        const projects = await Project.find();
        const skills = await Skill.find();

        const nodes = [];
        const links = [];

        // Add skill nodes
        skills.forEach(skill => {
            nodes.push({ id: skill.name, group: 1, type: 'skill', description: skill.description });
        });

        // Add project nodes and create links
        projects.forEach(project => {
            nodes.push({ id: project.title, group: 2, type: 'project', description: project.description });

            // Safely handle the techStack field
            if (project.techStack && typeof project.techStack === 'string') {
                const techStack = project.techStack.split(',').map(tech => tech.trim());
                techStack.forEach(tech => {
                    if (skills.some(s => s.name === tech)) {
                        links.push({ source: tech, target: project.title, value: 1 });
                    }
                });
            }
        });

        res.json({ nodes, links });
    } catch (err) {
        // Log the error for debugging purposes
        console.error('Error in skillsGraph route:', err);
        res.status(500).json({ message: 'Internal Server Error: Failed to generate graph data.' });
    }
});

module.exports = router;
