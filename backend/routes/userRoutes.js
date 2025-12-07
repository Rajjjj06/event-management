const express = require('express');
const { body } = require('express-validator');
const {
  getUsers,
  createUser,
  updateUserRole,
  deleteUser,
} = require('../controllers/userController');
const { protect, restrictTo } = require('../middlewares/auth');

const router = express.Router();

// All routes require authentication and superadmin role
router.use(protect);
router.use(restrictTo('superadmin'));

// Validation rules
const createUserValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('name')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Name cannot be more than 100 characters'),
  body('role')
    .optional()
    .isIn(['user', 'creator', 'admin', 'superadmin'])
    .withMessage('Role must be user, creator, admin, or superadmin'),
  body('password')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

const roleValidation = [
  body('role')
    .isIn(['user', 'creator', 'admin', 'superadmin'])
    .withMessage('Role must be user, creator, admin, or superadmin'),
];

router.get('/', getUsers);
router.post('/', createUserValidation, createUser);
router.put('/:id/role', roleValidation, updateUserRole);
router.delete('/:id', deleteUser);

module.exports = router;

