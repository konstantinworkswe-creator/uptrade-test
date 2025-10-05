export const API_CONFIG = {
  TIMEOUT: 10000,
  API_KEY: 'reqres-free-v1',
} as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 6,
  DEFAULT_PAGE: 1,
} as const;

export const SEARCH = {
  DEBOUNCE_DELAY: 300,
} as const;

export const QUERY_CONFIG = {
  STALE_TIME: 5 * 60 * 1000,
  RETRY_COUNT: 1,
  MAX_RETRY_DELAY: 30000,
  BASE_RETRY_DELAY: 1000,
} as const;

export const VALIDATION = {
  MIN_NAME_LENGTH: 2,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

export const UI_CONFIG = {
  TABLE_COLUMNS: 4,
  MAX_NOTIFICATIONS: 3,
  NOTIFICATION_DURATION: {
    SUCCESS: 3000,
    ERROR: 5000,
  },
  PAGINATION: {
    SIBLINGS: 1,
    BOUNDARIES: 0,
  },
} as const;

export const API_DEFAULTS = {
  DEFAULT_PER_PAGE: 10,
} as const;
