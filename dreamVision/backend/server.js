// server.js
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 5000;

// enable CORS
app.use(cors());

// storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// serve uploaded images
app.use("/uploads", express.static("uploads"));

// upload endpoint
app.post("/upload", upload.single("image"), (req, res) => {
  try {
    const imagePath = `http://localhost:${PORT}/uploads/${req.file.filename}`;

    // Dummy AI result (replace later)
    const result = {
      title: "2BHK Modern House Plan",
      rooms: [
        "Living Room",
        "Kitchen",
        "Bedroom 1",
        "Bedroom 2",
        "Bathroom",
      ],
      image: imagePath,
    };

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Upload failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
