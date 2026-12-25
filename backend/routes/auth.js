const express = require('express');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Website = require('../models/Website');
const Domain = require('../models/Domain');
const { authMiddleware, signToken } = require('../middleware/auth');
const { buildDefaultWebsiteData } = require('../utils/defaultWebsiteData');

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: 'Full name, email, and password are required' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const normalizedPhone = phone ? String(phone).trim() : '';

    const existingEmail = await User.findOne({ email: normalizedEmail });
    if (existingEmail) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    if (normalizedPhone) {
      const existingPhone = await User.findOne({ phone: normalizedPhone });
      if (existingPhone) {
        return res.status(409).json({ message: 'This mobile number is already registered' });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      fullName: String(fullName).trim(),
      email: normalizedEmail,
      phone: normalizedPhone,
      password: hashedPassword,
    });

    const token = signToken(user._id);
    return res.status(201).json({ token, user: user.toSafeObject() });
  } catch (err) {
    if (err && err.code === 11000) {
      const dupField = Object.keys(err.keyPattern || err.keyValue || {})[0];
      if (dupField === 'phone') {
        return res.status(409).json({ message: 'This mobile number is already registered' });
      }
      if (dupField === 'email') {
        return res.status(409).json({ message: 'An account with this email already exists' });
      }
      return res.status(409).json({ message: 'An account with these details already exists' });
    }
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Registration failed' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signToken(user._id);
    return res.json({ token, user: user.toSafeObject() });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Login failed' });
  }
});

// GET /api/auth/profile
router.get('/profile', authMiddleware, async (req, res) => {
  return res.json(req.user.toSafeObject());
});

// PUT /api/auth/profile
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { fullName, email, phone } = req.body;
    if (email) {
      const normalizedEmail = String(email).toLowerCase().trim();
      if (normalizedEmail !== req.user.email) {
        const conflict = await User.findOne({ email: normalizedEmail });
        if (conflict) {
          return res.status(409).json({ message: 'Email is already in use' });
        }
        req.user.email = normalizedEmail;
      }
    }
    if (fullName !== undefined) req.user.fullName = String(fullName).trim();
    if (phone !== undefined) {
      const normalizedPhone = String(phone).trim();
      if (normalizedPhone && normalizedPhone !== req.user.phone) {
        const phoneConflict = await User.findOne({
          phone: normalizedPhone,
          _id: { $ne: req.user._id },
        });
        if (phoneConflict) {
          return res.status(409).json({ message: 'This mobile number is already registered' });
        }
      }
      req.user.phone = normalizedPhone;
    }

    await req.user.save();
    return res.json({ message: 'Profile updated', user: req.user.toSafeObject() });
  } catch (err) {
    if (err && err.code === 11000) {
      const dupField = Object.keys(err.keyPattern || err.keyValue || {})[0];
      if (dupField === 'phone') {
        return res.status(409).json({ message: 'This mobile number is already registered' });
      }
      if (dupField === 'email') {
        return res.status(409).json({ message: 'Email is already in use' });
      }
    }
    console.error('Update profile error:', err);
    return res.status(500).json({ message: 'Failed to update profile' });
  }
});

// POST /api/auth/verify-password
router.post('/verify-password', authMiddleware, async (req, res) => {
  try {
    const { password } = req.body;
    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }
    const isMatch = await bcrypt.compare(password, req.user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Incorrect password' });
    }
    return res.json({ valid: true });
  } catch (err) {
    console.error('Verify password error:', err);
    return res.status(500).json({ message: 'Password verification failed' });
  }
});

// POST /api/auth/reset-password
router.post('/reset-password', authMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new passwords are required' });
    }
    if (String(newPassword).length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters' });
    }
    const isMatch = await bcrypt.compare(currentPassword, req.user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    req.user.password = await bcrypt.hash(newPassword, 10);
    await req.user.save();
    return res.json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error('Reset password error:', err);
    return res.status(500).json({ message: 'Failed to update password' });
  }
});

// POST /api/auth/forgot-password (local mock: logs reset URL to console)
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) {
      return res.json({ message: 'If that account exists, a reset link was generated.' });
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(rawToken).digest('hex');
    user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
    await user.save();

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const resetUrl = `${frontendUrl}/reset-password?token=${rawToken}`;
    console.log('\n[LOCAL MOCK EMAIL] Password reset link:');
    console.log(`  To:  ${user.email}`);
    console.log(`  URL: ${resetUrl}\n`);

    return res.json({
      message: 'Password reset link generated (check backend console in local mode)',
      resetUrl,
    });
  } catch (err) {
    console.error('Forgot password error:', err);
    return res.status(500).json({ message: 'Failed to process password reset' });
  }
});

// POST /api/auth/validate-reset-token
router.post('/validate-reset-token', async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ message: 'Reset token is required' });
    }
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({
      resetPasswordToken: hashed,
      resetPasswordExpires: { $gt: new Date() },
    });
    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired reset token' });
    }
    return res.json({ valid: true });
  } catch (err) {
    console.error('Validate reset token error:', err);
    return res.status(500).json({ message: 'Failed to validate reset token' });
  }
});

// POST /api/auth/reset-password-with-token
router.post('/reset-password-with-token', async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ message: 'Token and new password are required' });
    }
    if (String(newPassword).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({
      resetPasswordToken: hashed,
      resetPasswordExpires: { $gt: new Date() },
    });
    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired reset token' });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    return res.json({ message: 'Password reset successfully' });
  } catch (err) {
    console.error('Reset password with token error:', err);
    return res.status(500).json({ message: 'Failed to reset password' });
  }
});

// POST /api/auth/complete-onboarding
router.post('/complete-onboarding', authMiddleware, async (req, res) => {
  try {
    const { websiteName, subdomain } = req.body;
    if (!websiteName || !subdomain) {
      return res.status(400).json({ message: 'Website name and subdomain are required' });
    }

    const cleanSubdomain = String(subdomain).toLowerCase().trim();
    const existingSub = await Website.findOne({ 'data.subdomain': cleanSubdomain });
    if (existingSub && existingSub.userId.toString() !== req.userId.toString()) {
      return res.status(409).json({ message: 'Subdomain is already taken' });
    }

    const websiteData = buildDefaultWebsiteData({
      websiteName: String(websiteName).trim(),
      subdomain: cleanSubdomain,
      email: req.user.email,
      phone: req.user.phone,
    });

    const website = await Website.create({
      userId: req.userId,
      name: String(websiteName).trim(),
      data: websiteData,
      isPublished: false,
      publishedUrl: null,
    });

    await Domain.findOneAndUpdate(
      { websiteId: website._id },
      { $set: { userId: req.userId, websiteId: website._id, subdomain: cleanSubdomain, isPublished: false } },
      { upsert: true, new: true }
    );

    req.user.onboardingCompleted = true;
    req.user.onboardingData = {
      websiteName: String(websiteName).trim(),
      subdomain: cleanSubdomain,
      completedAt: new Date(),
    };
    await req.user.save();

    return res.json({ user: req.user.toSafeObject(), website });
  } catch (err) {
    console.error('Complete onboarding error:', err);
    return res.status(500).json({ message: 'Failed to complete onboarding' });
  }
});

// POST /api/auth/fix-onboarding-status
router.post('/fix-onboarding-status', authMiddleware, async (req, res) => {
  try {
    const count = await Website.countDocuments({ userId: req.userId });
    if (count > 0 && !req.user.onboardingCompleted) {
      req.user.onboardingCompleted = true;
      await req.user.save();
    }
    return res.json({ user: req.user.toSafeObject() });
  } catch (err) {
    console.error('Fix onboarding error:', err);
    return res.status(500).json({ message: 'Failed to fix onboarding status' });
  }
});

module.exports = router;
