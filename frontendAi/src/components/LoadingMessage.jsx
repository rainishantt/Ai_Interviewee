
import "./LoadingMessage.css";

function LoadingMessage({ message = "Please wait..." }) {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>

      <h3 className="loading-title">
        {message}
      </h3>

      <p className="loading-description">
        Our AI is processing your request. This may take a few moments.
      </p>
    </div>
  );
}

export default LoadingMessage;
