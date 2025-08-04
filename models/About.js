const mongoose = require('mongoose');

const AboutSchema = new mongoose.Schema({
  name: String,
  title: String,
  description: String,
  profileImage: String,
  resumeLink: {
        type: String,
        required: false, // Make it optional
    },
});

module.exports = mongoose.model('About', AboutSchema);
