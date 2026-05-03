export const ENV_KEYS = {
  API_BASE_URL: "VITE_API_BASE_URL",
  API_VERSION: "VITE_API_VERSION",
} as const;

export const DEFAULTS = {
  API_BASE_URL: "http://localhost:5000",
  API_VERSION: "api/v1",
} as const;

export const API_PATHS = {
  AUTH: "auth",
  USER: "users",
  MATCH: "match",
} as const;

export const AUTH_ENDPOINTS = {
  LOGIN: "login",
  REGISTER: "signup",
  LOGOUT: "logout",
  REFRESH: "refresh",
  ME: "profile",
} as const;
