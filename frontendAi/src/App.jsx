
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import Home from "./pages/Home";
import Interview from "./pages/Interview";
import Result from "./pages/Result";
import Notfound from "./pages/Notfound";

import useInterview from "./hooks/useInterview";
import ErrorMessage from "./components/ErrorMessage";

import "./App.css";

function App() {
  const navigate = useNavigate();

  // Get interview states and functions
  const {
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
  } = useInterview();

  // Start interview
  const startInterview = async (candidateData) => {
    const success = await handleStart(candidateData);

    if (success) {
      navigate("/interview");
    }
  };

  // Submit answers for evaluation
  const finishInterview = async (answers) => {
    const success = await handleFinish(answers);

    if (success) {
      navigate("/result");
    }
  };

  // Restart interview
  const restartInterview = () => {
    handleReset();
    navigate("/");
  };

  return (
    <div className="app">
      {error && (
        <ErrorMessage
          message={error}
          onRetry={clearError}
        />
      )}

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <Home
              onStart={startInterview}
              loading={loading}
            />
          }
        />

        {/* Interview Page */}
        <Route
          path="/interview"
          element={
            candidate && questions.length > 0 ? (
              <Interview
                candidate={candidate}
                questions={questions}
                onFinish={finishInterview}
                loading={evaluating}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Result Page */}
        <Route
          path="/result"
          element={
            result ? (
              <Result
                candidate={candidate}
                result={result}
                onRestart={restartInterview}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Not Found Page */}
        <Route path="*" element={<Notfound />} />
      </Routes>
    </div>
  );
}

export default App;
