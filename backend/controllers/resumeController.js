const Resume = require("../models/Resume");
const extractText = require("../utils/extractText");

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const extractedText = await extractText(req.file);

    const resume = await Resume.create({
      fileName: req.file.originalname,
      text: extractedText,
    });

    res.json({
      resumeId: resume._id,
      fileName: resume.fileName,
      uploadedAt: resume.uploadedAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteResume = async (req, res) => {
  try {
    await Resume.findByIdAndDelete(req.params.id);

    res.json({
      message: "Resume deleted",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};