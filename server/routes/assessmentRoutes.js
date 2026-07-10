const express = require("express");

const {
  saveAssessment,
  getAssessmentHistory,
  getDashboardStats,
} = require("../controllers/assessmentController");

const router = express.Router();

router.post("/", saveAssessment);

router.get("/stats/:userId", getDashboardStats);

router.get("/:userId", getAssessmentHistory);

module.exports = router;