/**
 * @constants API_ENDPOINTS
 * @summary API endpoint constants for the application
 * @domain core
 * @category api
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/security/login',
    REGISTER: '/security/register',
    LOGOUT: '/security/logout',
    REFRESH: '/security/refresh',
  },
} as const;
