const NETWORK_ERROR_MESSAGE =
  "Unable to connect to the server. Please check your internet connection and try again.";

export const getEmployeeErrorInfo = (error, fallbackMessage) => {
  const status = error?.response?.status ?? null;
  const rawMessage = error?.response?.data?.message;

  if (typeof rawMessage === "string" && rawMessage.trim()) {
    return { message: rawMessage.trim(), status };
  }

  if (Array.isArray(rawMessage)) {
    const joined = rawMessage
      .filter((item) => typeof item === "string" && item.trim())
      .map((item) => item.trim())
      .join(". ");

    if (joined) {
      return { message: joined, status };
    }
  }

  if (error && !error.response) {
    return { message: NETWORK_ERROR_MESSAGE, status };
  }

  return { message: fallbackMessage, status };
};
