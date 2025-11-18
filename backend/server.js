const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

// Use CORS to allow requests from the React Native app
app.use(cors());

// Ensure the 'uploads' directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Set up multer for file storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir); // Use the absolute path
  },
  filename: function (req, file, cb) {
    // Keep the original file name, but add a timestamp to avoid overwrites
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage: storage });

// The /upload endpoint
app.post('/upload', upload.single('blueprint'), (req, res) => {
  // Check if a file was uploaded
  if (!req.file) {
    return res.status(400).json({ error: 'No blueprint file uploaded.' });
  }

  // Simulate the 3D conversion process
  console.log('Received file:', req.file.filename);
  console.log('Simulating 3D model conversion...');

  // Simulate a delay for the conversion
  setTimeout(() => {
    // Simulate a successful conversion with some metadata
    const responseData = {
      message: 'File uploaded and conversion successful!',
      downloadLink: `http://localhost:${port}/downloads/${req.file.filename}.glb`, // Fake GLB link
      confidenceScore: Math.random() * (0.99 - 0.75) + 0.75, // Random score between 75% and 99%
      warnings: [
        'Low-resolution details might be simplified.',
        'Texture mapping is automated and may have imperfections.',
      ],
    };

    console.log('Simulation complete. Sending response:', responseData);
    res.status(200).json(responseData);
  }, 2000); // 2-second delay to simulate work
});

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
