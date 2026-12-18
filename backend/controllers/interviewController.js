
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const ALLOWED_QUESTION_COUNTS = [5, 10, 15];

// ======================================
// GENERATE INTERVIEW QUESTIONS
// ======================================

const generateQuestions = async (req, res) => {
  try {
    const candidate = req.body.candidate || req.body;

    const role = candidate.role;
    const experience = candidate.experience || "Fresher";
    const questionCount = Number(candidate.questionCount ?? 10);

    // Validate job role
    if (typeof role !== "string" || !role.trim()) {
      return res.status(400).json({
        success: false,
        message: "Job role is required."
      });
    }

    // Validate question count
    if (!ALLOWED_QUESTION_COUNTS.includes(questionCount)) {
      return res.status(400).json({
        success: false,
        message: "Question count must be 5, 10, or 15."
      });
    }

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",

      messages: [
        {
          role: "system",
          content: `
            You are an experienced technical interviewer.

            Generate exactly ${questionCount} relevant interview
            questions based on the candidate's job role and experience.

            Include a balanced combination of:

            1. Fundamental and conceptual questions.
            2. Technical knowledge questions.
            3. Practical implementation questions.
            4. Real-world scenario-based questions.
            5. Project-related questions.

            Distribute these question types appropriately
            across the complete interview.

            Adjust the difficulty according to the candidate's
            experience level.

            Avoid repeating questions.

            Return only valid JSON in this format:

            {
              "questions": [
                "Question 1",
                "Question 2"
              ]
            }

            The questions array must contain exactly
            ${questionCount} questions.
          `
        },
        {
          role: "user",
          content: `
            Job Role: ${role}
            Experience Level: ${experience}
            Required Question Count: ${questionCount}

            Generate exactly ${questionCount} interview questions.

            Keep the questions understandable, relevant,
            and appropriate for the candidate's experience.
          `
        }
      ],

      response_format: {
        type: "json_object"
      },

      temperature: 0.7,
      max_completion_tokens: 2500
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("AI returned an empty response.");
    }

    const result = JSON.parse(content);

    // Validate generated questions
    if (
      !Array.isArray(result.questions) ||
      result.questions.length !== questionCount ||
      result.questions.some(
        question =>
          typeof question !== "string" || !question.trim()
      )
    ) {
      throw new Error("AI returned an invalid question format.");
    }

    return res.status(200).json({
      success: true,
      questions: result.questions
    });

  } catch (error) {
    console.error("Groq Question Generation Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate interview questions."
    });
  }
};


// ======================================
// EVALUATE INTERVIEW ANSWERS
// ======================================

const evaluateAnswers = async (req, res) => {
  try {
    const { candidate, answers } = req.body;

    const role = candidate?.role;
    const candidateName = candidate?.name || "Candidate";
    const experience = candidate?.experience || "Fresher";
    const questionCount = Number(candidate?.questionCount ?? 10);

    // Validate candidate role
    if (typeof role !== "string" || !role.trim()) {
      return res.status(400).json({
        success: false,
        message: "Candidate job role is required."
      });
    }

    // Validate selected question count
    if (!ALLOWED_QUESTION_COUNTS.includes(questionCount)) {
      return res.status(400).json({
        success: false,
        message: "Question count must be 5, 10, or 15."
      });
    }

    // Validate answer count
    if (
      !Array.isArray(answers) ||
      answers.length !== questionCount
    ) {
      return res.status(400).json({
        success: false,
        message: `All ${questionCount} interview answers are required.`
      });
    }

    // Validate every question and answer
    const invalidAnswer = answers.some(
      item =>
        !item ||
        typeof item.question !== "string" ||
        typeof item.answer !== "string" ||
        !item.question.trim() ||
        !item.answer.trim()
    );

    if (invalidAnswer) {
      return res.status(400).json({
        success: false,
        message: "All interview questions must have valid answers."
      });
    }

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",

      messages: [
        {
          role: "system",
          content: `
            You are an experienced technical interviewer.

            Evaluate the candidate's answers fairly.

            Consider:

            1. Technical knowledge.
            2. Correctness of answers.
            3. Clarity of explanation.
            4. Relevance to the question.
            5. Practical understanding.

            Consider the candidate's job role and experience
            when evaluating the answers.

            Evaluate all ${questionCount} answers.

            Return only valid JSON in this exact format:

            {
              "overallScore": 75,
              "strongPoints": [
                "Good understanding of JavaScript"
              ],
              "weakPoints": [
                "Needs to improve knowledge of React hooks"
              ],
              "suggestions": [
                "Practice React hooks with practical examples"
              ],
              "overallFeedback": "The candidate has a good basic understanding but needs more practical experience."
            }

            Rules:

            - Give a score between 0 and 100.
            - Be honest, constructive, and specific.
            - Evaluate only the answers provided.
            - Do not assume knowledge that the candidate
              has not demonstrated.
            - Consider the overall performance across all answers.
            - Return arrays for strongPoints, weakPoints,
              and suggestions, even if an array is empty.
          `
        },
        {
          role: "user",
          content: `
            Candidate Name: ${candidateName}
            Job Role: ${role}
            Experience Level: ${experience}
            Total Questions: ${questionCount}

            Interview Questions and Answers:

            ${answers.map((item, index) => `
              Question ${index + 1}: ${item.question}
              Answer: ${item.answer}
            `).join("\n")}

            Evaluate this candidate's complete interview performance.
          `
        }
      ],

      response_format: {
        type: "json_object"
      },

      temperature: 0.5,
      max_completion_tokens: 3000
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("AI returned an empty evaluation.");
    }

    const evaluation = JSON.parse(content);

    // Validate AI evaluation structure
    const score = Number(evaluation.overallScore);

    if (
      !Number.isFinite(score) ||
      score < 0 ||
      score > 100 ||
      !Array.isArray(evaluation.strongPoints) ||
      !Array.isArray(evaluation.weakPoints) ||
      !Array.isArray(evaluation.suggestions) ||
      typeof evaluation.overallFeedback !== "string"
    ) {
      throw new Error("AI returned an invalid evaluation format.");
    }

    return res.status(200).json({
      success: true,
      evaluation: {
        overallScore: score,
        strongPoints: evaluation.strongPoints,
        weakPoints: evaluation.weakPoints,
        suggestions: evaluation.suggestions,
        overallFeedback: evaluation.overallFeedback
      }
    });

  } catch (error) {
    console.error("Groq Evaluation Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to evaluate interview answers."
    });
  }
};


// ======================================
// EXPORT CONTROLLERS
// ======================================

module.exports = {
  generateQuestions,
  evaluateAnswers
};
