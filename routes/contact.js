const express = require("express");
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Contact = require("../models/Contact");

router.post("/", authenticate, async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: "Message sent successfully" });
  } catch (error) {
    res.status(400).json({ error: "Error sending message" });
  }
});

module.exports = router;
