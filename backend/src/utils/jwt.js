import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/**
 * Sign a new JWT token
 * @param {object} payload - The token payload (e.g. { id, email, role })
 * @param {string} [expiresIn='1d'] - Token expiration duration
 * @returns {string} Signed JWT token
 */
export const signToken = (payload, expiresIn = '1d') => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn });
};

/**
 * Verify a JWT token
 * @param {string} token - The JWT token to verify
 * @returns {object} Decoded token payload
 */
export const verifyToken = (token) => {
  return jwt.verify(token, env.JWT_SECRET);
};
