import { env } from '../config/env.js';

export const errorHandler = (err, req, res, next) => {
  // Log the error
  console.error(`[Error] ${err.name || 'UnknownError'}: ${err.message}`);
  if (env.NODE_ENV !== 'production' && err.stack) {
    console.error(err.stack);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let errors = err.errors || undefined;

  // Map database/prisma, token validation errors to specific statuses if needed
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Unauthorized: Invalid or expired token';
  }

  // Map CORS errors
  if (err.message && (err.message.includes('CORS') || err.message.includes('Not allowed by CORS'))) {
    statusCode = 403;
    message = 'Forbidden: CORS policy restriction';
  }

  // Clean up 500 errors in production
  if (statusCode === 500 && env.NODE_ENV === 'production') {
    message = 'Internal server error';
  }

  const responseBody = {
    success: false,
    message,
    ...(errors && { errors }),
    ...(env.NODE_ENV !== 'production' && { stack: err.stack }),
  };

  res.status(statusCode).json(responseBody);
};
