const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = {
  debug: (message, data = {}) => {
    if (isDevelopment) {
      console.log(`[DEBUG] ${message}`, data);
    }
  },

  info: (message, data = {}) => {
    console.log(`[INFO] ${message}`, data);
  },

  warn: (message, data = {}) => {
    console.warn(`[WARN] ${message}`, data);
  },

  error: (message, error = null) => {
    console.error(`[ERROR] ${message}`, error);
  },
};
