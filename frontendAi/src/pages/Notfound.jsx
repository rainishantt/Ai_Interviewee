
import { Link } from "react-router-dom";
import "./Notfound.css";

function Notfound() {
  return (
    <div className="notfound-page">
      <div className="notfound-background-shape shape-one"></div>
      <div className="notfound-background-shape shape-two"></div>

      <div className="notfound-content">
        {/* Brand */}
        <Link to="/" className="notfound-brand">
          <span className="notfound-brand-icon">P</span>
          <span>PrepWise</span>
        </Link>

        {/* Error Content */}
        <div className="notfound-illustration">
          <span className="notfound-four">4</span>
          <div className="notfound-zero">
            <span>?</span>
          </div>
          <span className="notfound-four">4</span>
        </div>

        <p className="notfound-label">PAGE NOT FOUND</p>

        <h1>Oops! You seem lost.</h1>

        <p className="notfound-description">
          The page you're looking for doesn't exist, may have been moved,
          or the URL might be incorrect.
        </p>

        {/* Actions */}
        <div className="notfound-actions">
          <Link to="/" className="notfound-home-btn">
            <span>←</span> Back to Home
          </Link>

          <button
            className="notfound-back-btn"
            onClick={() => window.history.back()}
          >
            Go Back
          </button>
        </div>

        <div className="notfound-help">
          <span>✦</span>
          Don't worry! Your interview preparation journey is still waiting.
        </div>
      </div>

      {/* Footer */}
      <footer className="notfound-footer">
        © 2026 PrepWise. Practice today. Succeed tomorrow.
      </footer>
    </div>
  );
}

export default Notfound;
