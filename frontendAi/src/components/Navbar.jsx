
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Interview<span>Pro</span>
        </Link>

        <div className="navbar-links">
          <Link to="/">Home</Link>
          <a href="/#features">Features</a>
          <a href="/#about">About</a>
        </div>

        <Link to="/" className="navbar-button">
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
