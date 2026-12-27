import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { User } from '../models/User.js';
import { generateToken } from '../middleware/auth.middleware.js';

function getCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

export const register = asyncHandler(async () => {
  throw new AppError(
    'Public registration is disabled. Contact a Platform Admin to create an account.',
    403
  );
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError('Please provide email and password', 400);
  }

  const user = await User.findOne({ email: String(email).toLowerCase().trim() })
    .select('+password')
    .populate('role');
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  if (!user.isActive) {
    throw new AppError('Account is disabled', 401);
  }

  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  const token = generateToken(user._id);
  res.cookie('bdwa_token', token, getCookieOptions());

  res.json({
    status: 'success',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isPlatformAdmin: user.isPlatformAdmin,
      isActive: user.isActive,
      lastLogin: user.lastLogin,
    },
  });
});

export const logout = asyncHandler(async (req, res) => {
  res.cookie('bdwa_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: new Date(0),
  });
  res.json({ status: 'success', message: 'Logged out' });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    throw new AppError('Please provide your email address', 400);
  }

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new AppError(
      'Password reset email service is not configured. Contact the Platform Admin.',
      503
    );
  }

  const user = await User.findOne({ email: String(email).toLowerCase().trim() });

  if (user) {
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/admin/reset-password/${resetToken}`;

    try {
      const nodemailer = await import('nodemailer');
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || 'no-reply@bdwa.example.org',
        to: user.email,
        subject: 'BDWA Admin Portal - Password Reset',
        text: `You requested a password reset. Click the link below to set a new password:\n\n${resetUrl}\n\nThis link expires in 10 minutes.`,
        html: `<p>You requested a password reset.</p><p><a href="${resetUrl}">Reset your password</a></p><p>This link expires in 10 minutes.</p>`,
      });
    } catch {
      user.passwordResetToken = undefined;
      user.passwordResetExpires = undefined;
      await user.save({ validateBeforeSave: false });
      throw new AppError('Unable to send password reset email. Please try again later.', 502);
    }
  }

  res.json({
    status: 'success',
    message: 'If an account exists for this email, password reset instructions have been sent.',
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password, confirmPassword } = req.body;

  if (!password || typeof password !== 'string' || password.length < 8) {
    throw new AppError('Password must be at least 8 characters', 400);
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    throw new AppError('Passwords do not match', 400);
  }

  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    throw new AppError('Token is invalid or has expired', 400);
  }

  const salt = await bcrypt.genSalt(12);
  user.password = await bcrypt.hash(password, salt);
  user.passwordChangedAt = new Date();
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  res.json({ status: 'success', message: 'Password reset successful' });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (
    !currentPassword ||
    !newPassword ||
    typeof newPassword !== 'string' ||
    newPassword.length < 8
  ) {
    throw new AppError('Current password and a new password (min 8 chars) are required', 400);
  }

  const user = await User.findById(req.user.id).select('+password');
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    throw new AppError('Current password is incorrect', 400);
  }

  const salt = await bcrypt.genSalt(12);
  user.password = await bcrypt.hash(newPassword, salt);
  user.passwordChangedAt = new Date();
  await user.save();

  const token = generateToken(user._id);
  res.cookie('bdwa_token', token, getCookieOptions());

  res.json({ status: 'success', message: 'Password changed successfully' });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({
    status: 'success',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      isPlatformAdmin: req.user.isPlatformAdmin,
      isActive: req.user.isActive,
      lastLogin: req.user.lastLogin,
    },
  });
});
