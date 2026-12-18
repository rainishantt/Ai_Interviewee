
import { useEffect, useRef, useState } from "react";
import "./Interview.css";

function Interview({ candidate, questions, onFinish, loading }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [voiceMode, setVoiceMode] = useState(false);

  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [error, setError] = useState("");

  const recognitionRef = useRef(null);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];

  const questionText =
    typeof currentQuestion === "string"
      ? currentQuestion
      : currentQuestion?.question || currentQuestion?.text || "";

  const currentAnswer = answers[currentIndex] || "";

  const answeredCount = Object.values(answers).filter(
    (answer) => answer.trim().length > 0
  ).length;

  const progress =
    totalQuestions > 0
      ? ((currentIndex + 1) / totalQuestions) * 100
      : 0;

  // ---------------------------------
  // STOP SPEECH RECOGNITION
  // ---------------------------------

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    setIsListening(false);
    setInterimTranscript("");
  };

  // ---------------------------------
  // TEXT TO SPEECH
  // ---------------------------------

  const speakQuestion = () => {
    if (!("speechSynthesis" in window)) {
      setError("Your browser does not support text-to-speech.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(questionText);

    utterance.lang = "en-IN";
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // ---------------------------------
  // SPEECH TO TEXT
  // ---------------------------------

  const startRecording = () => {
    setError("");

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        "Speech recognition is not supported. Please use Google Chrome or Microsoft Edge."
      );
      return;
    }

    if (isListening) return;

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
      setInterimTranscript("");
    };

    recognition.onresult = (event) => {
      let finalTranscript = "";
      let temporaryTranscript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          temporaryTranscript += transcript;
        }
      }

      if (finalTranscript) {
        setAnswers((previous) => ({
          ...previous,
          [currentIndex]: (
            (previous[currentIndex] || "") +
            " " +
            finalTranscript
          ).trim(),
        }));
      }

      setInterimTranscript(temporaryTranscript);
    };

    recognition.onerror = (event) => {
      setIsListening(false);

      if (event.error === "not-allowed") {
        setError("Please allow microphone access in your browser.");
      } else if (event.error !== "no-speech") {
        setError("Microphone error: " + event.error);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript("");
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  // ---------------------------------
  // STOP ALL VOICE FEATURES
  // ---------------------------------

  const stopAllVoice = () => {
    stopRecording();

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setIsSpeaking(false);
  };

  // ---------------------------------
  // CLEANUP
  // ---------------------------------

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // ---------------------------------
  // QUESTION NAVIGATION
  // ---------------------------------

  const goToNext = () => {
    if (currentIndex < totalQuestions - 1) {
      stopAllVoice();
      setError("");
      setCurrentIndex((previous) => previous + 1);
    }
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      stopAllVoice();
      setError("");
      setCurrentIndex((previous) => previous - 1);
    }
  };

  const handleAnswerChange = (value) => {
    setAnswers((previous) => ({
      ...previous,
      [currentIndex]: value,
    }));
  };

  // ---------------------------------
  // SUBMIT INTERVIEW
  // ---------------------------------

  const handleSubmit = () => {
    stopAllVoice();
    setError("");

    const allAnswered = questions.every(
      (_, index) => answers[index]?.trim()
    );

    if (!allAnswered) {
      setError("Please answer all questions before submitting.");
      return;
    }

    const formattedAnswers = questions.map((question, index) => ({
      question:
        typeof question === "string"
          ? question
          : question.question || question.text || "",
      answer: answers[index] || "",
    }));

    onFinish(formattedAnswers);
  };

  // ---------------------------------
  // EMPTY QUESTION CHECK
  // ---------------------------------

  if (!totalQuestions) {
    return (
      <div className="interview-page">
        <div className="interview-empty">
          <h2>No Interview Questions Found</h2>
          <p>Please return to the home page and start again.</p>
        </div>
      </div>
    );
  }

  // ---------------------------------
  // UI
  // ---------------------------------

  return (
    <div className="interview-page">

      {/* HEADER */}

      <header className="interview-header">
        <div className="interview-brand">
          <span className="brand-icon">AI</span>
          <span>
            Prep<span className="brand-highlight">Wise</span>
          </span>
        </div>

        <div className="header-center">
          <span className="live-indicator"></span>
          LIVE INTERVIEW SESSION
        </div>

        <div className="candidate-info">
          <div className="candidate-avatar">
            {(candidate?.name || "C").charAt(0).toUpperCase()}
          </div>

          <span>{candidate?.name || "Candidate"}</span>
        </div>
      </header>

      {/* MAIN CONTENT */}

      <main className="interview-main">

        {/* PAGE INTRO */}

        <div className="interview-welcome">
          <div>
            <span className="interview-eyebrow">
              YOUR PERSONAL AI INTERVIEW
            </span>

            <h1>Let's Start Your Interview</h1>

            <p>
              Stay confident, take your time, and give your best answers.
            </p>
          </div>

          <div className="interview-role">
            <span>INTERVIEW ROLE</span>
            <strong>{candidate?.role || "Software Professional"}</strong>
          </div>
        </div>

        {/* PROGRESS */}

        <section className="progress-card">

          <div className="progress-top">
            <div>
              <span className="progress-label">YOUR PROGRESS</span>
              <h3>
                Question {currentIndex + 1}
                <span> / {totalQuestions}</span>
              </h3>
            </div>

            <div className="progress-percentage">
              {Math.round(progress)}%
            </div>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="progress-bottom">
            <span>{answeredCount} answered</span>
            <span>{totalQuestions - answeredCount} remaining</span>
          </div>

        </section>

        {/* MODE SELECTOR */}

        <section className="mode-card">
          <div className="mode-description">
            <div className="mode-icon">🎙</div>

            <div>
              <h3>Choose Your Interview Mode</h3>
              <p>Select how you want to answer questions.</p>
            </div>
          </div>

          <div className="mode-options">

            <button
              type="button"
              className={!voiceMode ? "mode-option active" : "mode-option"}
              onClick={() => {
                stopAllVoice();
                setVoiceMode(false);
              }}
            >
              <span>⌨</span>
              Text + Voice
            </button>

            <button
              type="button"
              className={voiceMode ? "mode-option active" : "mode-option"}
              onClick={() => {
                stopAllVoice();
                setVoiceMode(true);
              }}
            >
              <span>🎤</span>
              Voice Only
            </button>

          </div>
        </section>

        {/* QUESTION CARD */}

        <section className="question-card">

          <div className="question-top">
            <div className="question-number">
              QUESTION {String(currentIndex + 1).padStart(2, "0")}
            </div>

            <div className="question-status">
              {currentAnswer.trim() ? (
                <>
                  <span className="status-dot answered-dot"></span>
                  Answered
                </>
              ) : (
                <>
                  <span className="status-dot pending-dot"></span>
                  Pending
                </>
              )}
            </div>
          </div>

          <div className="question-content">

            <div className="ai-avatar">
              <span>AI</span>
              <div className="ai-avatar-glow"></div>
            </div>

            <div className="question-text">
              <span>AI INTERVIEWER ASKS</span>

              <h2>{questionText}</h2>

              <p>
                Take a moment to understand the question before answering.
              </p>
            </div>

          </div>

          {/* SPEAK QUESTION */}

          <div className="question-actions">
            <button
              type="button"
              className="speak-button"
              onClick={speakQuestion}
            >
              <span>{isSpeaking ? "🔊" : "▶"}</span>
              {isSpeaking ? "Speaking..." : "Listen to Question"}
            </button>

            {isSpeaking && (
              <span className="speaking-indicator">
                AI is speaking
              </span>
            )}
          </div>

          {/* ANSWER AREA */}

          <div className="answer-section">

            <div className="answer-heading">
              <label>
                {voiceMode ? "YOUR SPOKEN ANSWER" : "YOUR ANSWER"}
              </label>

              <span>
                {currentAnswer.trim()
                  ? `${currentAnswer.trim().split(/\s+/).length} words`
                  : "Not answered yet"}
              </span>
            </div>

            {!voiceMode && (
              <textarea
                className="answer-textarea"
                placeholder="Type your answer here... Explain your thoughts clearly and provide examples wherever possible."
                value={currentAnswer}
                onChange={(e) => handleAnswerChange(e.target.value)}
              />
            )}

            {voiceMode && (
              <div className="voice-only-panel">

                <div className="voice-visual">
                  <div className={isListening ? "voice-wave active" : "voice-wave"}>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>

                <h3>
                  {isListening
                    ? "Listening to your answer..."
                    : "Ready to hear your answer"}
                </h3>

                <p>
                  Click the microphone and start speaking clearly.
                </p>

                <div className="voice-transcript">
                  {currentAnswer || interimTranscript
                    ? (
                      <>
                        {currentAnswer}
                        {interimTranscript && (
                          <span className="interim-text">
                            {" "}{interimTranscript}
                          </span>
                        )}
                      </>
                    )
                    : "Your spoken answer will appear here..."}
                </div>

              </div>
            )}

            {/* MICROPHONE CONTROLS */}

            <div className="voice-controls">

              {!isListening ? (
                <button
                  type="button"
                  className="mic-button"
                  onClick={startRecording}
                >
                  <span>🎙</span>
                  Start Recording
                </button>
              ) : (
                <button
                  type="button"
                  className="mic-button recording"
                  onClick={stopRecording}
                >
                  <span>■</span>
                  Stop Recording
                </button>
              )}

              {isListening && (
                <span className="recording-text">
                  <span className="recording-dot"></span>
                  Recording in progress
                </span>
              )}

              {currentAnswer && (
                <button
                  type="button"
                  className="clear-answer"
                  onClick={() => handleAnswerChange("")}
                >
                  Clear Answer
                </button>
              )}

            </div>

          </div>

          {/* ERROR MESSAGE */}

          {error && (
            <div className="interview-error">
              <span>⚠</span>
              {error}
            </div>
          )}

          {/* NAVIGATION */}

          <div className="question-navigation">

            <button
              type="button"
              className="previous-button"
              onClick={goToPrevious}
              disabled={currentIndex === 0 || loading}
            >
              ← Previous
            </button>

            <div className="navigation-dots">
              {questions.map((_, index) => (
                <button
                  type="button"
                  key={index}
                  aria-label={`Go to question ${index + 1}`}
                  className={[
                    "navigation-dot",
                    currentIndex === index ? "current" : "",
                    answers[index]?.trim() ? "completed" : "",
                  ].join(" ")}
                  onClick={() => {
                    stopAllVoice();
                    setError("");
                    setCurrentIndex(index);
                  }}
                />
              ))}
            </div>

            {currentIndex < totalQuestions - 1 ? (
              <button
                type="button"
                className="next-button"
                onClick={goToNext}
                disabled={loading}
              >
                Next Question →
              </button>
            ) : (
              <button
                type="button"
                className="submit-button"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Evaluating..." : "Submit Interview ✓"}
              </button>
            )}

          </div>

        </section>

        {/* FOOTER NOTE */}

        <div className="interview-footer-note">
          <span>✦</span>
          Take your time. Clear and structured answers make a great impression.
        </div>

      </main>
    </div>
  );
}

export default Interview;
