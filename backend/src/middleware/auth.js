import { verifyToken } from '../utils/jwt.js';

export const auth = (req, res, next) => {
  try {
    let token;

    // Check for token in Authorization header (Bearer <token>)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied: No token provided'
      });
    }

    // Verify token
    const decoded = verifyToken(token);
    
    // Attach user payload (id, email, role) to the request
    req.user = decoded;
    
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Access denied: Invalid or expired token'
    });
  }
};
