// const express = require('express');
// const router = express.Router();
// const About = require('../models/About');

// router.get("/", async (req, res) => {
//   const about = await About.findOne();
//   res.json(about);
// });

// module.exports = router;



const express = require('express');
const router = express.Router();
const About = require('../models/About'); // Assuming you created this model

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
router.post('/', async (req, res) => {
    try {
        const { resumeLink } = req.body;
        // Use findOneAndUpdate to find and update the existing profile
        const updatedProfile = await About.findOneAndUpdate({}, { resumeLink }, { new: true, upsert: true });
        res.json(updatedProfile);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;