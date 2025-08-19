const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const { authenticate } = require("./middleware/auth"); // Import the auth middleware

// require("dotenv").config({path: './.env' });
// Conditionally load .env for local development only
if (process.env.NODE_ENV !== 'production') {
  require("dotenv").config({ path: './.env' });
}

const app = express();
// app.use(cors());
// app.use(cors({ origin: 'https://portfoliocm.netlify.app' }));
// Configure CORS to allow requests from your Netlify frontend URL AND your local host
const allowedOrigins = [
  "https://portfoliocm.netlify.app",
  "http://localhost:3000",
];
app.use(cors({ origin: allowedOrigins }));

app.use(express.json());

const PORT = process.env.PORT || 5000;

// =======================================================
// NEW: File Upload & Static Serving Configuration
// =======================================================

// Create the 'uploads' directory if it doesn't exist
// This is where your images will be stored on the server
// The express.static middleware makes the files in this directory publicly accessible
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Set up disk storage for multer to save uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Specify the destination folder for the images
    cb(null, "uploads/"); // The 'uploads/' folder must exist in your project root
  },
  filename: (req, file, cb) => {
    // Define the filename for the uploaded file
    cb(null, Date.now() + path.extname(file.originalname)); // Generates a unique filename using the current timestamp and original extension
  },
});

const upload = multer({ storage: storage }); // Configure multer to use the defined storage

// API endpoint for file upload
// This route uses multer middleware to handle a single file with the field name 'image'
app.post("/api/upload", authenticate, upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded." });
  }

  // Construct the relative URL of the uploaded image
  // This is the value you will save in your MongoDB document
  const imageUrl = `/uploads/${req.file.filename}`;

  // Respond with the URL so the frontend can store it
  res.status(200).json({ imageUrl: imageUrl });
});

const aboutRoute = require("./routes/about");
const projectsRoute = require("./routes/projects");
const contactRoute = require("./routes/contact");
const skillsGraphRoute = require("./routes/skillsGraph");
const skillsRoute = require("./routes/skills");
const educationRoute = require("./routes/education");
const certificationsRoute = require("./routes/certifications");
const internshipsRoute = require("./routes/internships");

app.use("/api/about", aboutRoute);
app.use("/api/projects", projectsRoute);
app.use("/api/contact", contactRoute);
app.use("/api/skills-graph", skillsGraphRoute);
app.use("/api/skills", skillsRoute);
app.use("/api/education", educationRoute);
app.use("/api/certifications", certificationsRoute);
app.use("/api/internships", internshipsRoute);

app.get("/test", (req, res) => {
  res.status(200).send("Server is working!");
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));
