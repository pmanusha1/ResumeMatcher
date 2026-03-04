const Resume = require("../models/Resume");
const compareResumeWithJD = require("../services/openRouterService");

exports.analyzeResume = async (req, res) => {
  try {
    const { resumeId, jobDescription } = req.body;

    if (!resumeId || !jobDescription) {
      return res.status(400).json({
        message: "Missing resumeId or jobDescription",
      });
    }

    const resume = await Resume.findById(resumeId);

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    const result = await compareResumeWithJD(
      resume.text,
      jobDescription
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};