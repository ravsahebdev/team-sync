const ACCESS_TOKEN_KEY = "teamsync_access_token";
const REFRESH_TOKEN_KEY = "teamsync_refresh_token";

export const getAccessToken = () => {
  try {
    return localStorage.getItem(ACCESS_TOKEN_KEY) || "";
  } catch {
    return "";
  }
};

export const getRefreshToken = () => {
  try {
    return localStorage.getItem(REFRESH_TOKEN_KEY) || "";
  } catch {
    return "";
  }
};

export const setAccessToken = (accessToken) => {
  if (!accessToken) return;
  try {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  } catch {
    // Ignore storage quota or private mode restrictions
  }
};

export const setAuthTokens = (tokens) => {
  if (!tokens) return;
  try {
    if (tokens.accessToken) {
      localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
    }
    if (tokens.refreshToken) {
      localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
    }
  } catch {
    // Ignore storage quota or private mode restrictions
  }
};

export const clearAuthTokens = () => {
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  } catch {
    // Ignore storage access errors
  }
};
