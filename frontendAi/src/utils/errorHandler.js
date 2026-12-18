
const errorHandler = (error) => {
  // Network or server connection error
  if (!error.response) {
    return "Unable to connect to the server. Please check your internet or backend connection.";
  }

  // Get HTTP status code
  const status = error.response.status;

  // Get backend error message
  const backendMessage = error.response.data?.message;

  switch (status) {
    case 400:
      return backendMessage || "Invalid request. Please check your input.";

    case 401:
      return "Unauthorized request. Please try again.";

    case 403:
      return "You don't have permission to perform this action.";

    case 404:
      return "Requested resource was not found.";

    case 500:
      return "Internal server error. Please try again later.";

    default:
      return backendMessage || error.message || "Something went wrong.";
  }
};

export default errorHandler;
