// src/middleware/auth.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

// Extend the Express Request type to include our user payload
export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: string;
  };
}

// Middleware 1: Verify the token
export const authenticate = (req: AuthRequest, res: Response, next: NextFunction): any => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. No token provided.' });
  }

  // The header looks like "Bearer <token>", so we split by space and take the 2nd part
  const token = authHeader.split(' ')[1];

  try {
    // Verify the token using our secret key
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; role: string };
    
    // Attach the decoded user data to the request object so routes can use it
    req.user = decoded; 
    next(); // Pass control to the next function/route
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token.' });
  }
};

// Middleware 2: Check the user's role
export const authorize = (allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): any => {
    // If there's no user, or their role isn't in the allowed list, block them
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: `Access denied. Requires one of the following roles: ${allowedRoles.join(', ')}` 
      });
    }
    
    next(); // They have the right role, let them through!
  };
};