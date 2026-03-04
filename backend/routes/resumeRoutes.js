const express = require("express");
const multer = require("multer");

const {
  uploadResume,
  deleteResume,
} = require("../controllers/resumeController");

const router = express.Router();

const upload = multer();

router.post("/upload", upload.single("resume"), uploadResume);

router.delete("/:id", deleteResume);

module.exports = router;