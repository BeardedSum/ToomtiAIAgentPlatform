import { User, UserRole, UserStatus } from '@prisma/client';
import { prisma } from '../../config/database';
import { redis } from '../../config/redis';
import { AppError } from '../../middleware/errorHandler';
import { hashPassword, comparePassword, validatePasswordStrength } from '../../utils/password';
import { generateTokenPair, verifyToken } from '../../utils/jwt';
import logger from '../../utils/logger';
import {
  RegisterInput,
  LoginInput,
  RefreshTokenInput,
} from '../validators/auth.validators';

export class AuthService {
  /**
   * Register a new user
   */
  async register(data: RegisterInput): Promise<{
    user: Partial<User>;
    tokens: { accessToken: string; refreshToken: string };
  }> {
    try {
      // Validate password strength
      const passwordValidation = validatePasswordStrength(data.password);
      if (!passwordValidation.isValid) {
        throw new AppError(
          `Weak password: ${passwordValidation.errors.join(', ')}`,
          400
        );
      }

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: data.email.toLowerCase() },
      });

      if (existingUser) {
        throw new AppError('Email already registered', 409);
      }

      // Hash password
      const hashedPassword = await hashPassword(data.password);

      // Create user
      const user = await prisma.user.create({
        data: {
          email: data.email.toLowerCase(),
          password: hashedPassword,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          country: data.country || 'NG',
          role: data.role || UserRole.CLIENT,
          company: data.company,
          companySize: data.companySize,
          industry: data.industry,
          status: UserStatus.PENDING_VERIFICATION,
        },
      });

      // Generate tokens
      const tokens = generateTokenPair({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Store refresh token in Redis
      await redis.set(
        `refresh_token:${user.id}`,
        tokens.refreshToken,
        30 * 24 * 60 * 60 // 30 days
      );

      // TODO: Send verification email

      logger.info('New user registered', { userId: user.id, email: user.email });

      // Return user without password
      const { password, ...userWithoutPassword } = user;

      return {
        user: userWithoutPassword,
        tokens,
      };
    } catch (error) {
      logger.error('Registration error:', error);
      throw error;
    }
  }

  /**
   * Login user
   */
  async login(data: LoginInput): Promise<{
    user: Partial<User>;
    tokens: { accessToken: string; refreshToken: string };
  }> {
    try {
      // Find user
      const user = await prisma.user.findUnique({
        where: { email: data.email.toLowerCase() },
      });

      if (!user) {
        throw new AppError('Invalid email or password', 401);
      }

      // Check password
      const isPasswordValid = await comparePassword(data.password, user.password);

      if (!isPasswordValid) {
        throw new AppError('Invalid email or password', 401);
      }

      // Check user status
      if (user.status === UserStatus.SUSPENDED) {
        throw new AppError('Account suspended. Please contact support.', 403);
      }

      // Generate tokens
      const tokens = generateTokenPair({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Store refresh token in Redis
      await redis.set(
        `refresh_token:${user.id}`,
        tokens.refreshToken,
        30 * 24 * 60 * 60 // 30 days
      );

      // Update last login
      await prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
      });

      logger.info('User logged in', { userId: user.id, email: user.email });

      // Return user without password
      const { password, ...userWithoutPassword } = user;

      return {
        user: userWithoutPassword,
        tokens,
      };
    } catch (error) {
      logger.error('Login error:', error);
      throw error;
    }
  }

  /**
   * Refresh access token
   */
  async refreshAccessToken(data: RefreshTokenInput): Promise<{
    accessToken: string;
    refreshToken: string;
  }> {
    try {
      // Verify refresh token
      const decoded = verifyToken(data.refreshToken);

      // Check if refresh token exists in Redis
      const storedToken = await redis.get(`refresh_token:${decoded.userId}`);

      if (!storedToken || storedToken !== data.refreshToken) {
        throw new AppError('Invalid refresh token', 401);
      }

      // Get user
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
      });

      if (!user || user.status !== UserStatus.ACTIVE) {
        throw new AppError('User not found or inactive', 401);
      }

      // Generate new tokens
      const tokens = generateTokenPair({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Update refresh token in Redis
      await redis.set(
        `refresh_token:${user.id}`,
        tokens.refreshToken,
        30 * 24 * 60 * 60
      );

      return tokens;
    } catch (error) {
      logger.error('Token refresh error:', error);
      throw error;
    }
  }

  /**
   * Logout user
   */
  async logout(userId: string): Promise<void> {
    try {
      // Remove refresh token from Redis
      await redis.delete(`refresh_token:${userId}`);

      logger.info('User logged out', { userId });
    } catch (error) {
      logger.error('Logout error:', error);
      throw error;
    }
  }

  /**
   * Get current user profile
   */
  async getMe(userId: string): Promise<Partial<User>> {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
          _count: {
            select: {
              agents: true,
              deployments: true,
            },
          },
        },
      });

      if (!user) {
        throw new AppError('User not found', 404);
      }

      const { password, ...userWithoutPassword } = user;

      return userWithoutPassword;
    } catch (error) {
      logger.error('Get user error:', error);
      throw error;
    }
  }

  /**
   * Verify email
   */
  async verifyEmail(token: string): Promise<void> {
    try {
      // TODO: Implement email verification logic
      // This would typically involve:
      // 1. Verify the token
      // 2. Find the user associated with the token
      // 3. Update user.emailVerified to true
      // 4. Update user.status to ACTIVE

      throw new AppError('Email verification not yet implemented', 501);
    } catch (error) {
      logger.error('Email verification error:', error);
      throw error;
    }
  }

  /**
   * Request password reset
   */
  async forgotPassword(email: string): Promise<void> {
    try {
      const user = await prisma.user.findUnique({
        where: { email: email.toLowerCase() },
      });

      if (!user) {
        // Don't reveal if user exists
        logger.warn('Password reset requested for non-existent email', { email });
        return;
      }

      // TODO: Generate reset token and send email
      // This would typically involve:
      // 1. Generate a secure reset token
      // 2. Store it in Redis with expiry (e.g., 1 hour)
      // 3. Send password reset email

      logger.info('Password reset requested', { userId: user.id, email });
    } catch (error) {
      logger.error('Forgot password error:', error);
      throw error;
    }
  }

  /**
   * Reset password
   */
  async resetPassword(token: string, newPassword: string): Promise<void> {
    try {
      // TODO: Implement password reset logic
      // This would typically involve:
      // 1. Verify the reset token
      // 2. Find the user
      // 3. Hash new password
      // 4. Update user password
      // 5. Invalidate reset token

      throw new AppError('Password reset not yet implemented', 501);
    } catch (error) {
      logger.error('Password reset error:', error);
      throw error;
    }
  }
}

export default new AuthService();
