const { AppError } = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// @desc    Get all users
// @route   GET /api/users
// @access  Private (SuperAdmin only)
const getUsers = asyncHandler(async (req, res, next) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: users.length,
    data: {
      users,
    },
  });
});

// @desc    Create a new user
// @route   POST /api/users
// @access  Private (SuperAdmin only)
const createUser = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'fail',
      errors: errors.array(),
    });
  }

  const { email, name, role, password } = req.body;

  // Check if user already exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    return next(new AppError('User already exists with this email', 400));
  }

  // Generate a temporary password if not provided
  const tempPassword = password || `temp${Math.random().toString(36).slice(-8)}`;

  // Create user
  const user = await User.create({
    name: name || email.split('@')[0],
    email,
    password: tempPassword,
    role: role || 'user',
  });

  res.status(201).json({
    status: 'success',
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      // Only return temp password if it was auto-generated
      ...(!password && { tempPassword: 'User created. Password must be set via password reset.' }),
    },
  });
});

// @desc    Update user role
// @route   PUT /api/users/:id/role
// @access  Private (SuperAdmin only)
const updateUserRole = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'fail',
      errors: errors.array(),
    });
  }

  const { role } = req.body;
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new AppError('No user found with that ID', 404));
  }

  // Prevent changing own role
  if (user._id.toString() === req.user.id) {
    return next(new AppError('You cannot change your own role', 400));
  }

  user.role = role;
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    status: 'success',
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  });
});

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private (SuperAdmin only)
const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new AppError('No user found with that ID', 404));
  }

  // Prevent deleting yourself
  if (user._id.toString() === req.user.id) {
    return next(new AppError('You cannot delete your own account', 400));
  }

  await User.findByIdAndDelete(req.params.id);

  res.status(204).json({
    status: 'success',
    data: null,
  });
});

module.exports = {
  getUsers,
  createUser,
  updateUserRole,
  deleteUser,
};

