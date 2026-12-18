
import "./ErrorMessage.css";

function ErrorMessage({ message, onRetry }) {
  if (!message) {
    return null;
  }

  return (
    <div className="error-container">
      <div className="error-icon">
        <span>!</span>
      </div>

      <div className="error-content">
        <h3>Something went wrong</h3>

        <p>{message}</p>

        {onRetry && (
          <button
            className="error-retry-button"
            onClick={onRetry}
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorMessage;