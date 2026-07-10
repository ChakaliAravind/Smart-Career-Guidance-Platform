const Assessment = require("../models/Assessment");

// Save Assessment
const saveAssessment = async (req, res) => {
  try {
    const { userId, score, career, skills } = req.body;

    const assessment = await Assessment.create({
      userId,
      score,
      career,
      skills,
    });

    res.status(201).json({
      message: "Assessment saved successfully",
      assessment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get User Assessment History
const getAssessmentHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const history = await Assessment.find({ userId }).sort({
      createdAt: -1,
    });

    res.json(history);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Dashboard Stats
const getDashboardStats = async (req, res) => {
  try {
    const { userId } = req.params;

    const assessments = await Assessment.find({ userId }).sort({
      createdAt: -1,
    });

    const latestScore =
      assessments.length > 0 ? assessments[0].score : 0;

    const skills = new Set();

    assessments.forEach((item) => {
      item.skills.forEach((skill) => skills.add(skill));
    });

    res.json({
      assessments: assessments.length,
      latestScore,
      skills: skills.size,
      streak: assessments.length,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  saveAssessment,
  getAssessmentHistory,
  getDashboardStats,
};