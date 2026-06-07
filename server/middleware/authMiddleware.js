import jwt from 'jsonwebtoken';

// Protect routes - Verify token & attach decoded payload to req.user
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
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'bazario_jwt_secret_2024_change_in_prod');

      // Attach decoded payload directly to req.user
      req.user = decoded;

      return next();
    } catch (error) {
      res.status(401);
      return next(new Error('Not authorized'));
    }
  }

  if (!token) {
    res.status(401);
    return next(new Error('Not authorized'));
  }
};

// Admin middleware - restrict access to admin users
export const adminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    next(new Error('Admin access required'));
  }
};

// Export admin alias to remain compatible with existing product routes import
export const admin = adminMiddleware;
