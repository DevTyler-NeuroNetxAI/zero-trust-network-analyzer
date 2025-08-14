// Shared constants for Zero-Trust Network Analyzer

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500
} as const;

export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  MIN_LENGTH: (min: number) => `Minimum length is ${min} characters`,
  MAX_LENGTH: (max: number) => `Maximum length is ${max} characters`
} as const;

export const FEATURE_FLAGS = {
  INCIDENT_RESPONSE: true,
  THREAT_DETECTION: true,
  RATE_LIMITING: true,
  DATA_VALIDATION: true,
  ERROR_HANDLING: true,
  API_DOCUMENTATION: true,
  MONITORING_DASHBOARD: true,
  SECURITY_AUDIT_LOGS: true,
  USER_AUTHENTICATION: true,
  VULNERABILITY_SCANNER: true
} as const;
