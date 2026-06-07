import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Protect routes - Verify token & attach user to req
export const protect = async (req, res, next) => {
  let token;

  // Check for Bearer token in headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Split the Authorization header to extract the JWT
      token = req.headers.authorization.split(' ')[1];

      // Decode/Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Fetch user from DB excluding password field and attach to req.user
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        res.status(401);
        return next(new Error('Not authorized, user not found'));
      }

      if (!req.user.isActive) {
        res.status(401);
        return next(new Error('Not authorized, user account is inactive'));
      }

      return next();
    } catch (error) {
      res.status(401);
      return next(new Error('Not authorized, token verification failed'));
    }
  }

  if (!token) {
    res.status(401);
    return next(new Error('Not authorized, no token provided'));
  }
};

// Admin middleware - restrict access to admin users
export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    next(new Error('Access denied: Admin permissions required'));
  }
};
