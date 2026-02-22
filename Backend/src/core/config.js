require('dotenv').config();

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

module.exports = {
  app: {
    PORT: process.env.PORT || 3000
  },

  db: {
    URL: required('DB_URL')
  },

  storage: {
    PATH: process.env.STORAGE_PATH || 'uploads'
  },

  auth: {
    JWT_SECRET: required('JWT_SECRET'),
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d'
  },

  mail: {
    SMTP_HOST: process.env.SMTP_HOST || '',
    SMTP_USER: process.env.SMTP_USER || '',
    SMTP_PASS: process.env.SMTP_PASS || ''
  }
};
