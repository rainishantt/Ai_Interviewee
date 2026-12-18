
import "./Result.css";

function Result({ candidate, result, onRestart }) {
  if (!result) {
    return (
      <div className="result-page">
        <div className="result-empty">
          <h2>No interview result found</h2>
          <p>Please complete an interview to view your results.</p>
          <button onClick={onRestart}>Start New Interview</button>
        </div>
      </div>
    );
  }

  // Support both direct evaluation and API response formats
  const evaluation = result.evaluation || result;

  // Get score from Groq response
  const rawScore = Number(
    evaluation.overallScore ??
    evaluation.score ??
    evaluation.totalScore ??
    0
  );

  const score = Number.isFinite(rawScore)
    ? Math.min(100, Math.max(0, rawScore))
    : 0;

  // Determine performance level
  const performance =
    evaluation.performance ||
    (score >= 80
      ? "Excellent"
      : score >= 60
      ? "Good"
      : "Needs Improvement");

  // Get feedback
  const feedback =
    evaluation.overallFeedback ||
    evaluation.feedback ||
    "Your interview evaluation is complete.";

  // Support both backend and frontend field names
  const strengths = Array.isArray(evaluation.strongPoints)
    ? evaluation.strongPoints
    : Array.isArray(evaluation.strengths)
    ? evaluation.strengths
    : [];

  const improvements = Array.isArray(evaluation.weakPoints)
    ? evaluation.weakPoints
    : Array.isArray(evaluation.improvements)
    ? evaluation.improvements
    : [];

  const suggestions = Array.isArray(evaluation.suggestions)
    ? evaluation.suggestions
    : [];

  // Score-based message
  const getScoreMessage = () => {
    if (score >= 80) {
      return "Outstanding performance! Keep it up.";
    }

    if (score >= 60) {
      return "Good effort! A little more practice will help.";
    }

    return "Keep learning and practicing. You can improve!";
  };

  return (
    <div className="result-page">

      {/* HEADER */}
      <header className="result-header">
        <div className="result-brand">
          <span className="result-brand-icon">P</span>
          <span>PrepWise</span>
        </div>

        <button
          className="result-home-btn"
          onClick={onRestart}
        >
          Back to Home
        </button>
      </header>


      <main className="result-container">

        {/* PAGE HEADING */}
        <section className="result-heading">
          <div className="result-success-icon">✓</div>

          <p className="result-eyebrow">
            INTERVIEW COMPLETED
          </p>

          <h1>Your Interview Results</h1>

          <p>
            Great work, {candidate?.name || "Candidate"}!
            Here is your performance analysis.
          </p>
        </section>


        {/* SCORE OVERVIEW */}
        <section className="result-overview">

          {/* SCORE CARD */}
          <div className="score-card">

            <div className="score-card-heading">
              <span>Overall Score</span>
              <span className="score-label">
                AI Evaluation
              </span>
            </div>

            <div
              className="score-circle"
              style={{
                "--score": `${score * 3.6}deg`
              }}
            >
              <div className="score-circle-inner">
                <strong>{score}</strong>
                <span>/ 100</span>
              </div>
            </div>

            <h2>{performance}</h2>

            <p>{getScoreMessage()}</p>
          </div>


          {/* PERFORMANCE CARD */}
          <div className="performance-card">

            <div className="performance-card-heading">
              <span>Performance Summary</span>
              <span className="performance-icon">✦</span>
            </div>

            <h2>Interview Feedback</h2>

            <p className="performance-feedback">
              {feedback}
            </p>

            <div className="candidate-details">

              <div>
                <span>Candidate</span>
                <strong>
                  {candidate?.name || "Candidate"}
                </strong>
              </div>

              <div>
                <span>Target Role</span>
                <strong>
                  {candidate?.role || "Not specified"}
                </strong>
              </div>

              <div>
                <span>Experience</span>
                <strong>
                  {candidate?.experience || "Not specified"}
                </strong>
              </div>

            </div>
          </div>
        </section>


        {/* DETAILED ANALYSIS */}
        <section className="analysis-section">

          <div className="section-heading">
            <p className="result-eyebrow">
              DETAILED ANALYSIS
            </p>

            <h2>Your Performance Breakdown</h2>

            <p>
              Understand what went well and where you can improve.
            </p>
          </div>


          <div className="analysis-grid">

            {/* STRENGTHS */}
            <div className="analysis-card strengths-card">

              <div className="analysis-card-heading">
                <span className="analysis-icon strength-icon">
                  ✓
                </span>

                <h3>Your Strengths</h3>
              </div>

              {strengths.length > 0 ? (
                <ul>
                  {strengths.map((item, index) => (
                    <li key={index}>
                      <span>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="empty-analysis">
                  No strengths were provided.
                </p>
              )}

            </div>


            {/* IMPROVEMENTS */}
            <div className="analysis-card improvements-card">

              <div className="analysis-card-heading">
                <span className="analysis-icon improvement-icon">
                  ↗
                </span>

                <h3>Areas to Improve</h3>
              </div>

              {improvements.length > 0 ? (
                <ul>
                  {improvements.map((item, index) => (
                    <li key={index}>
                      <span>•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="empty-analysis">
                  No improvement areas were provided.
                </p>
              )}

            </div>

          </div>
        </section>


        {/* RECOMMENDATIONS */}
        <section className="recommendation-section">

          <div className="recommendation-heading">

            <div>
              <p className="result-eyebrow">
                YOUR NEXT STEPS
              </p>

              <h2>Recommended Learning Path</h2>

              <p>
                Focus on these areas to become more interview-ready.
              </p>
            </div>

            <span className="recommendation-sparkle">
              ✦
            </span>

          </div>


          {suggestions.length > 0 ? (
            <div className="suggestion-list">

              {suggestions.map((item, index) => (
                <div className="suggestion-item" key={index}>

                  <span className="suggestion-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p>{item}</p>

                  <span className="suggestion-arrow">
                    →
                  </span>

                </div>
              ))}

            </div>
          ) : (
            <p className="empty-analysis">
              No recommendations were provided.
            </p>
          )}

        </section>


        {/* FINAL ACTION */}
        <section className="result-final-action">

          <h2>Ready for your next challenge?</h2>

          <p>
            Practice again, improve your skills, and get closer
            to your dream job.
          </p>

          <button onClick={onRestart}>
            Start Another Interview <span>→</span>
          </button>

        </section>

      </main>


      {/* FOOTER */}
      <footer className="result-footer">
        <p>
          © 2026 PrepWise. Practice today. Succeed tomorrow.
        </p>
      </footer>

    </div>
  );
}

export default Result;
