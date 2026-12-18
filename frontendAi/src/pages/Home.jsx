import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home({ onStart, loading }) {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    experience: "Fresher",
    questionCount: 10,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === "questionCount" ? Number(value) : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.role.trim()) {
      return;
    }

    onStart(formData);
  };

  const questionOptions = [
    {
      value: 5,
      title: "Quick",
      description: "Short practice session",
      duration: "5 Questions",
    },
    {
      value: 10,
      title: "Standard",
      description: "Balanced interview practice",
      duration: "10 Questions",
    },
    {
      value: 15,
      title: "Detailed",
      description: "In-depth interview practice",
      duration: "15 Questions",
    },
  ];

  return (
    <div className="home-page">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-container">
          <Link to="/" className="brand">
            <span className="brand-icon">AI</span>
            <span>Prep<span className="brand-highlight">Wise</span></span>
          </Link>

          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </nav>

          <a href="#start" className="nav-button">
            Start Practicing <span>→</span>
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <main>
        <section className="hero-section" id="home">
          <div className="hero-container">

            <div className="hero-content">
              <div className="hero-tag">
                <span className="tag-dot"></span>
                YOUR PERSONAL AI INTERVIEW COACH
              </div>

              <h1>
                Prepare Smarter.
                <br />
                Interview <span>Better.</span>
              </h1>

              <p className="hero-description">
                Practice real-world interview questions, improve your
                communication, and discover your strengths with your
                personal AI-powered interview assistant.
              </p>

              <div className="hero-points">
                <div>
                  <span className="check-icon">✓</span>
                  Personalized interview questions
                </div>
                <div>
                  <span className="check-icon">✓</span>
                  Voice-based interview practice
                </div>
                <div>
                  <span className="check-icon">✓</span>
                  Instant performance feedback
                </div>
              </div>

              <a href="#start" className="hero-cta">
                Start Your Free Interview <span>→</span>
              </a>

              <div className="hero-note">
                No complicated setup. Just enter your details and begin.
              </div>
            </div>

            {/* CANDIDATE FORM */}
            <div className="form-wrapper" id="start">
              <div className="form-card">

                <div className="form-top">
                  <div className="form-icon">✦</div>
                  <div>
                    <h2>Start Your Interview</h2>
                    <p>Let's personalize your interview experience.</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>

                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="role">Job Role</label>
                    <input
                      id="role"
                      type="text"
                      name="role"
                      placeholder="e.g. Software Tester"
                      value={formData.role}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="experience">Experience Level</label>
                    <select
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                    >
                      <option value="Fresher">Fresher</option>
                      <option value="1-2 Years">1-2 Years</option>
                      <option value="3-5 Years">3-5 Years</option>
                      <option value="5+ Years">5+ Years</option>
                    </select>
                  </div>

                  {/* INTERVIEW QUESTION COUNT */}
                  <div className="form-group question-count-group">
                    <label>Interview Length</label>
                    <p className="question-count-description">
                      Choose how many questions you want to practice.
                    </p>

                    <div className="question-count-options">
                      {questionOptions.map((option) => (
                        <label
                          key={option.value}
                          className={`question-count-option ${
                            formData.questionCount === option.value
                              ? "selected"
                              : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name="questionCount"
                            value={option.value}
                            checked={
                              formData.questionCount === option.value
                            }
                            onChange={handleChange}
                          />

                          <span className="question-option-title">
                            {option.title}
                          </span>

                          <span className="question-option-count">
                            {option.duration}
                          </span>

                          <span className="question-option-description">
                            {option.description}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="start-button"
                    disabled={loading}
                  >
                    {loading ? (
                      "Preparing Your Interview..."
                    ) : (
                      <>Generate My Interview <span>→</span></>
                    )}
                  </button>

                </form>

                <div className="form-footer">
                  <span>🔒</span>
                  Your information is used to personalize your session.
                </div>
              </div>

              <div className="floating-card">
                <span className="floating-icon">✦</span>
                <div>
                  <strong>AI Powered</strong>
                  <small>Personalized practice</small>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* STATISTICS */}
        <section className="stats-section">
          <div className="stats-container">
            <div className="stat-item">
              <h3>AI</h3>
              <p>Powered Practice</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Practice Anytime</p>
            </div>
            <div className="stat-item">
              <h3>100%</h3>
              <p>Self-Paced Learning</p>
            </div>
            <div className="stat-item">
              <h3>∞</h3>
              <p>Practice Opportunities</p>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-label">WHY PREPWISE?</span>
            <h2>Everything You Need to Ace Your Interview</h2>
            <p>
              Build confidence through structured practice and
              meaningful feedback.
            </p>
          </div>

          <div className="features-grid">

            <article className="feature-card">
              <div className="feature-icon purple">✦</div>
              <h3>AI Generated Questions</h3>
              <p>
                Get interview questions tailored to your selected
                job role and experience level.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon blue">🎙</div>
              <h3>Voice Interview</h3>
              <p>
                Practice speaking your answers and improve your
                interview communication skills.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon orange">📊</div>
              <h3>Performance Analysis</h3>
              <p>
                Understand your performance with scores,
                strengths and improvement suggestions.
              </p>
            </article>

          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="about-content">
            <span className="section-label">YOUR JOURNEY STARTS HERE</span>
            <h2>Turn Interview Anxiety Into Confidence.</h2>
            <p>
              PrepWise helps you prepare for interviews in a
              comfortable environment. Practice at your own pace,
              learn from your performance, and take the next step
              towards your career goals.
            </p>
            <a href="#start" className="about-button">
              Start Preparing <span>→</span>
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <Link to="/" className="brand footer-brand">
            <span className="brand-icon">AI</span>
            <span>Prep<span className="brand-highlight">Wise</span></span>
          </Link>

          <p>Practice with purpose. Interview with confidence.</p>

          <span className="copyright">
            © {new Date().getFullYear()} PrepWise. All rights reserved.
          </span>
        </div>
      </footer>

    </div>
  );
}

export default Home;