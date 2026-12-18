
import { useState } from "react";

import {
  generateQuestions,
  evaluateAnswers,
} from "../services/interviewServices";

// Set false to use the real Groq backend
const MOCK_MODE = false;

// Mock interview questions
const mockQuestions = [
  "What is Software Testing and why is it important?",
  "Explain the difference between Manual Testing and Automation Testing.",
  "What is the Software Testing Life Cycle (STLC)?",
  "What is the difference between Smoke Testing and Sanity Testing?",
  "Explain the difference between Severity and Priority.",
  "What is Regression Testing?",
  "What are the different types of software testing?",
  "Explain the difference between Verification and Validation.",
  "What is the Page Object Model in Selenium?",
  "What is the difference between findElement and findElements?",
  "How do you handle dynamic web elements in Selenium?",
  "What is an API and why do we test APIs?",
  "Explain the difference between PUT and PATCH.",
  "How do you validate a response in REST Assured?",
  "How would you investigate a failed test in a CI/CD pipeline?",
];

// Mock evaluation result
const mockEvaluation = {
  score: 85,
  performance: "Excellent",
  feedback:
    "You demonstrated good understanding of software testing concepts. Your answers show a strong foundation in QA.",
  strengths: [
    "Good understanding of testing fundamentals.",
    "Clear explanation of testing concepts.",
    "Good technical knowledge.",
  ],
  improvements: [
    "Include more real-world examples.",
    "Improve explanation of advanced automation concepts.",
    "Practice scenario-based interview questions.",
  ],
  suggestions: [
    "Practice Selenium automation.",
    "Learn API testing using REST Assured.",
    "Improve SQL query writing skills.",
  ],
};

function useInterview() {
  const [candidate, setCandidate] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState("");

  // Generate interview questions
  const handleStart = async (data) => {
    try {
      setLoading(true);
      setError("");
      setResult(null);
      setQuestions([]);

      const questionCount = Number(data.questionCount ?? 10);

      if (![5, 10, 15].includes(questionCount)) {
        throw new Error("Please select 5, 10, or 15 questions.");
      }

      // Keep question count in candidate information
      const candidateData = {
        ...data,
        questionCount,
      };

      let generatedQuestions;

      if (MOCK_MODE) {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        generatedQuestions = mockQuestions.slice(0, questionCount);
      } else {
        generatedQuestions = await generateQuestions(candidateData);
      }

      // Validate generated questions against selected count
      if (
        !Array.isArray(generatedQuestions) ||
        generatedQuestions.length !== questionCount ||
        !generatedQuestions.every(
          (question) =>
            typeof question === "string" && question.trim()
        )
      ) {
        throw new Error(
          `Expected ${questionCount} valid interview questions. Please try again.`
        );
      }

      setCandidate(candidateData);
      setQuestions(generatedQuestions);

      return true;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to generate interview questions."
      );

      return false;
    } finally {
      setLoading(false);
    }
  };

  // Evaluate candidate answers
  const handleFinish = async (answers) => {
    try {
      setEvaluating(true);
      setError("");

      if (!Array.isArray(answers) || answers.length !== questions.length) {
        throw new Error(
          `Please submit all ${questions.length} interview answers.`
        );
      }

      let evaluation;

      if (MOCK_MODE) {
        await new Promise((resolve) => setTimeout(resolve, 1500));

        evaluation = mockEvaluation;
      } else {
        evaluation = await evaluateAnswers(candidate, answers);
      }

      if (!evaluation || typeof evaluation !== "object") {
        throw new Error("Invalid evaluation received from the server.");
      }

      setResult(evaluation);

      return true;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to evaluate your answers."
      );

      return false;
    } finally {
      setEvaluating(false);
    }
  };

  // Reset interview
  const handleReset = () => {
    setCandidate(null);
    setQuestions([]);
    setResult(null);
    setLoading(false);
    setEvaluating(false);
    setError("");
  };

  // Clear error message
  const clearError = () => {
    setError("");
  };

  return {
    candidate,
    questions,
    result,
    loading,
    evaluating,
    error,
    handleStart,
    handleFinish,
    handleReset,
    clearError,
  };
}

export default useInterview;
