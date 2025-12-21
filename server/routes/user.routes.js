// routes/user.routes.js (UPDATED)
const express = require("express");
const { getUsersForSidebar, updateProfile } = require("../controllers/user.controller.js");
const protectRoute = require("../middleware/protectRoute.js");
const multer = require("multer");
const path = require("path");

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Only image files are allowed"));
  },
});

router.get("/", protectRoute, getUsersForSidebar);
router.put("/profile", protectRoute, upload.single("profilePic"), updateProfile); // NEW

module.exports = router;

// const express = require("express");
// const protectRoute = require("../middleware/protectRoute.js");
// const { getUsersForSidebar } = require("../controllers/user.controller.js");

// const router = express.Router();

// router.get("/", protectRoute, getUsersForSidebar);

// module.exports = router;