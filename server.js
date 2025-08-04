// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 5000;

// // Routes
// const aboutRoute = require("./routes/about");
// const projectsRoute = require("./routes/projects");
// const contactRoute = require("./routes/contact");

// app.use("/api/about", aboutRoute);
// app.use("/api/projects", projectsRoute);
// app.use("/api/contact", contactRoute);

// // Connect to MongoDB
// mongoose
//   .connect(process.env.MONGO_URI)
// //   , {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //   })
//   .then(() => {
//     app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//   })
//   .catch((err) => console.log(err));



// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 5000;

// =======================================================
// NEW: File Upload & Static Serving Configuration
// =======================================================

// Create the 'uploads' directory if it doesn't exist
// This is where your images will be stored on the server
// The express.static middleware makes the files in this directory publicly accessible
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Set up disk storage for multer to save uploaded files
const storage = multer.diskStorage({
  // Specify the destination folder for the images
  destination: (req, file, cb) => {
    // The 'uploads/' folder must exist in your project root
    cb(null, 'uploads/');
  },
  // Define the filename for the uploaded file
  filename: (req, file, cb) => {
    // Generates a unique filename using the current timestamp and original extension
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Configure multer to use the defined storage
const upload = multer({ storage: storage });

// API endpoint for file upload
// This route uses multer middleware to handle a single file with the field name 'image'
app.post("/api/upload", upload.single("image"), (req, res) => {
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


app.use("/api/about", aboutRoute);
app.use("/api/projects", projectsRoute);
app.use("/api/contact", contactRoute);
app.use("/api/skills-graph", skillsGraphRoute);
app.use("/api/skills", skillsRoute);
app.use("/api/education", educationRoute);
app.use("/api/certifications", certificationsRoute);


app.get('/test', (req, res) => {
  res.status(200).send('Server is working!');
});


// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log(err));

