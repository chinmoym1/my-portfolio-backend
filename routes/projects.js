const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth'); // Import the auth middleware
const Project = require('../models/Project');

router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});


// POST is now a protected route
router.post('/', authenticate, async (req, res) => {
  try {
    const newProject = new Project(req.body);
    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT to update an existing project by ID (protected)
router.put('/:id', authenticate, async (req, res) => {
  try {
      const updatedProject = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!updatedProject) return res.status(404).json({ message: 'Project not found' });
      res.json(updatedProject);
  } catch (err) {
      res.status(400).json({ message: err.message });
  }
});

// DELETE a project by ID (protected)
router.delete('/:id', authenticate, async (req, res) => {
  try {
      const deletedProject = await Project.findByIdAndDelete(req.params.id);
      if (!deletedProject) return res.status(404).json({ message: 'Project not found' });
      res.json({ message: 'Project deleted successfully' });
  } catch (err) {
      res.status(500).json({ message: err.message });
  }
});

module.exports = router;
