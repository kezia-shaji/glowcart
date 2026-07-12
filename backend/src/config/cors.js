import { env } from './env.js';

export const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like curl, Postman, or local scripts) in development
    if (!origin) {
      if (env.NODE_ENV === 'development' || env.NODE_ENV === 'test') {
        return callback(null, true);
      }
      return callback(new Error('Origin header is required (CORS)'));
    }

    if (origin === env.FRONTEND_URL) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};
