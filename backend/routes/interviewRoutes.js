
const express = require("express");

const router = express.Router();

const {
  generateQuestions,
  evaluateAnswers
} = require("../controllers/interviewController");

router.post("/questions", generateQuestions);
router.post("/evaluate", evaluateAnswers);


module.exports = router;
