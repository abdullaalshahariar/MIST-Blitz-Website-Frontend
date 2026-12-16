export const CONFIG = {
  API_BASE_URL: "http://127.0.0.1:8000",
  ENDPOINTS: {
    LOGIN: "/api/v1/auth/login",
    SIGNUP: "/api/v1/users",
    LOGOUT: "/api/v1/auth/logout",
    ME: "/api/v1/auth/me",
    FORGOT_PASSWORD: "/api/v1/auth/password/reset-request",
    RESET_PASSWORD: "/api/v1/auth/password/reset-confirm",
  },
};