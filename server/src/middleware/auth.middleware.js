import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';
import { User } from '../models/User.js';

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || !secret.trim()) {
    throw new Error('JWT_SECRET environment variable is required');
  }
  return secret;
}

export function getJwtExpiresIn() {
  return process.env.JWT_EXPIRES_IN || '7d';
}

export function generateToken(userId) {
  return jwt.sign({ userId }, getJwtSecret(), { expiresIn: getJwtExpiresIn() });
}

export function verifyToken(token) {
  return jwt.verify(token, getJwtSecret());
}

export const protect = async (req, res, next) => {
  let token;
  if (req.headers.cookie) {
    const match = req.headers.cookie.match(/(?:^|;\s*)bdwa_token=([^;]+)/);
    if (match) token = decodeURIComponent(match[1]);
  }
  if (!token) {
    return next(new AppError('Not authorized to access this route', 401));
  }
  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.userId).select('-password').populate('role');
    if (!user) {
      return next(new AppError('User no longer exists', 401));
    }
    if (!user.isActive) {
      return next(new AppError('Account is disabled', 401));
    }
    if (user.passwordChangedAt && decoded.iat) {
      const changedTimestamp = Math.floor(user.passwordChangedAt.getTime() / 1000);
      if (decoded.iat < changedTimestamp) {
        return next(new AppError('Password was recently changed. Please log in again.', 401));
      }
    }
    req.user = user;
    next();
  } catch {
    return next(new AppError('Not authorized to access this route', 401));
  }
};
