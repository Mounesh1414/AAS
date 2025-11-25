import { sendError } from '../utils/response.js';

export const validateEmail = (req, res, next) => {
  const { email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailRegex.test(email)) {
    return sendError(res, 400, 'Please provide a valid email address');
  }

  next();
};

export const validatePassword = (req, res, next) => {
  const { password } = req.body;

  if (!password || password.length < 6) {
    return sendError(res, 400, 'Password must be at least 6 characters long');
  }

  next();
};

export const validateRequired = (fields) => {
  return (req, res, next) => {
    const missingFields = fields.filter((field) => !req.body[field]);

    if (missingFields.length > 0) {
      return sendError(res, 400, `Missing required fields: ${missingFields.join(', ')}`);
    }

    next();
  };
};
