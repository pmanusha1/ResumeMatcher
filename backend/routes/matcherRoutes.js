const express = require("express");

const { analyzeResume } = require("../controllers/matcherController");

const router = express.Router();

router.post("/analyze", analyzeResume);

module.exports = router;