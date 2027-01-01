const NON_RETRYABLE_STATUS_CODES = new Set([400, 401, 403, 404, 409, 422]);

const isNetworkFailure = (error, status) => {
  if (status !== null || error?.response) {
    return false;
  }

  return (
    error?.code === "ERR_NETWORK" ||
    error?.code === "ECONNABORTED" ||
    Boolean(error?.request) ||
    error?.message === "Network Error"
  );
};

export const normalizeDepartmentError = (
  error,
  fallbackMessage = "Something went wrong. Please try again.",
) => {
  if (!error) return null;

  const rawStatus = error?.response?.status ?? error?.status;
  const status = typeof rawStatus === "number" ? rawStatus : null;
  const networkFailure = isNetworkFailure(error, status);

  let canRetry = false;
  if (networkFailure) {
    canRetry = true;
  } else if (status !== null) {
    if (NON_RETRYABLE_STATUS_CODES.has(status)) {
      canRetry = false;
    } else if ((status >= 500 && status < 600) || status === 408 || status === 429) {
      canRetry = true;
    }
  }

  const backendMessage =
    typeof error?.response?.data?.message === "string" &&
    error.response.data.message.trim()
      ? error.response.data.message.trim()
      : null;

  const message =
    backendMessage ||
    (networkFailure
      ? "Unable to connect to the server. Please check your internet connection and try again."
      : typeof error?.message === "string" && error.message.trim()
        ? error.message.trim()
        : fallbackMessage);

  return {
    message,
    status,
    canRetry,
  };
};
