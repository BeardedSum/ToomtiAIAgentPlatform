import jwt from 'jsonwebtoken';
import { JwtPayload } from '../middleware/auth.middleware';

interface TokenData {
  userId: string;
  email: string;
  role: string;
}

/**
 * Generate access token
 */
export const generateAccessToken = (data: TokenData): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  const expiry = process.env.JWT_EXPIRY || '7d';

  return jwt.sign(
    {
      userId: data.userId,
      email: data.email,
      role: data.role,
    },
    secret,
    { expiresIn: expiry }
  );
};

/**
 * Generate refresh token
 */
export const generateRefreshToken = (data: TokenData): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  const expiry = process.env.JWT_REFRESH_EXPIRY || '30d';

  return jwt.sign(
    {
      userId: data.userId,
      email: data.email,
      role: data.role,
      type: 'refresh',
    },
    secret,
    { expiresIn: expiry }
  );
};

/**
 * Verify and decode token
 */
export const verifyToken = (token: string): JwtPayload => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not defined');
  }

  return jwt.verify(token, secret) as JwtPayload;
};

/**
 * Decode token without verification (use carefully)
 */
export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwt.decode(token) as JwtPayload;
  } catch (error) {
    return null;
  }
};

/**
 * Generate both access and refresh tokens
 */
export const generateTokenPair = (data: TokenData) => {
  return {
    accessToken: generateAccessToken(data),
    refreshToken: generateRefreshToken(data),
  };
};
