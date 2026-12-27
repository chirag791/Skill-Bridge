const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Demo mode helpers ---------------------------------------------------

// Accept any random value as "email": if it has no '@', we still store a
// deterministic, unique-looking address so the same value logs in to the
// same account next time.
const normalizeEmail = (raw) => {
  let email = String(raw || '').trim().toLowerCase().replace(/\s+/g, '');
  if (!email) return '';
  if (!email.includes('@')) {
    email = `${email.replace(/@/g, '')}@demo.skillbridge`;
  }
  return email;
};

// Guess a role from the email text so random values still land on a
// sensible dashboard; an explicit role from the request always wins.
const inferRoleFromEmail = (email) => {
  const e = email.toLowerCase();
  if (e.includes('admin')) return 'admin';
  if (e.includes('faculty') || e.includes('prof') || e.includes('academic') || e.includes('teacher')) return 'academician';
  if (e.includes('industry') || e.includes('company') || e.includes('hr') || e.includes('corp') || e.includes('recruit')) return 'industry';
  return 'student';
};

const pickRole = (bodyRole, email) => {
  const valid = ['student', 'academician', 'industry', 'admin'];
  if (bodyRole && valid.includes(bodyRole)) return bodyRole;
  return inferRoleFromEmail(email);
};

// Create a demo user on the fly with whatever credentials were typed,
// bypassing strict validators so ANY random value works.
const createDemoUser = async ({ email, password, role }) => {
  const localPart = email.split('@')[0] || 'user';
  const prettyName = localPart
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase()) || 'Demo User';

  const user = new User({
    name: prettyName,
    email,
    role,
    institution: 'Demo Institution',
  });

  // Hash manually so any password length works in demo mode
  const bcrypt = require('bcryptjs');
  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(password, salt);

  await user.save({ validateBeforeSave: false });
  return user;
};

// Helper: sign JWT
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// Helper: send token response
const sendTokenResponse = (user, statusCode, res) => {
  const token = signToken(user._id);
  res.status(statusCode).json({
    success: true,
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      institution: user.institution,
      department: user.department,
      profilePicture: user.profilePicture,
      companyName: user.companyName,
      designation: user.designation,
    },
  });
};

// @route   POST /api/auth/register
// @desc    Register a new user (demo mode: any email/password accepted)
// @access  Public
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').trim().notEmpty().withMessage('Email is required'),
    body('password').notEmpty().withMessage('Password is required'),
    body('role')
      .optional()
      .isIn(['student', 'academician', 'industry', 'admin'])
      .withMessage('Invalid role'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, password, institution, department, phone,
      rollNumber, semester, cgpa, bio, companyName, companyWebsite, designation } = req.body;

    const email = normalizeEmail(req.body.email);
    const role = req.body.role || 'student';

    try {
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ success: false, message: 'This email is already registered. Try logging in instead.' });
      }

      // Build a hashable password even if it is shorter than 6 chars
      const bcrypt = require('bcryptjs');
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(password, salt);

      const user = new User({
        name, email, role, institution, department, phone,
        rollNumber, semester, cgpa, bio, companyName, companyWebsite, designation,
        password: hashed,
      });

      await user.save({ validateBeforeSave: false });

      sendTokenResponse(user, 201, res);
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error during registration' });
    }
  }
);

// @route   POST /api/auth/login
// @desc    Login user (demo mode: any email/password works — unknown
//          emails are auto-created and saved, then routed by role)
// @access  Public
router.post(
  '/login',
  [
    body('email').trim().notEmpty().withMessage('Email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const email = normalizeEmail(req.body.email);
    const { password } = req.body;

    try {
      let user = await User.findOne({ email }).select('+password');

      // Demo auto-provision: unknown email -> create the account right now
      // with the typed password, so ANY random value can log in.
      if (!user) {
        const role = pickRole(req.body.role, email);
        user = await createDemoUser({ email, password, role });
        return sendTokenResponse(user, 200, res);
      }

      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        // Demo mode: if the typed password does not match, reset it to the
        // typed value so random credentials always let the user in.
        const bcrypt = require('bcryptjs');
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save({ validateBeforeSave: false });
      }

      if (!user.isActive) {
        return res.status(403).json({ success: false, message: 'Account is deactivated. Contact admin.' });
      }

      sendTokenResponse(user, 200, res);
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error during login' });
    }
  }
);

// @route   GET /api/auth/me
// @desc    Get current logged-in user
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/auth/profile
// @desc    Update current user's profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
  const allowedFields = [
    'name', 'institution', 'department', 'phone', 'bio',
    'rollNumber', 'semester', 'cgpa', 'skills',
    'companyName', 'companyWebsite', 'designation', 'profilePicture',
  ];

  const updateData = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      updateData[field] = req.body[field];
    }
  });

  try {
    const user = await User.findByIdAndUpdate(req.user._id, updateData, {
      new: true,
      runValidators: true,
    });
    res.json({ success: true, data: user, message: 'Profile updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while updating profile' });
  }
});

// @route   PUT /api/auth/change-password
// @desc    Change current user's password
// @access  Private
router.put('/change-password', protect, async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ success: false, message: 'Please provide current and new password' });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' });
  }

  try {
    const user = await User.findById(req.user._id).select('+password');

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: 'Password changed successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while changing password' });
  }
});

module.exports = router;
