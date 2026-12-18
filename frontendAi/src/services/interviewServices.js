
import axios from "axios";

// Backend API base URL
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5000/api/interview";

// Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Generate interview questions
export const generateQuestions = async (candidate) => {
  const response = await api.post("/questions", {
    role: candidate.role,
    experience: candidate.experience,
    questionCount: candidate.questionCount,
  });

  // Backend returns: { success: true, questions: [...] }
  return response.data.questions;
};

// Evaluate candidate answers
export const evaluateAnswers = async (candidate, answers) => {
  const response = await api.post("/evaluate", {
    candidate,
    answers,
  });

  // Backend returns: { success: true, evaluation: {...} }
  return response.data.evaluation;
};
