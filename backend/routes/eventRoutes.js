const express = require('express');
const { body } = require('express-validator');
const {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  getAllEventsForAdmin,
} = require('../controllers/eventController');
const { protect, restrictTo } = require('../middlewares/auth');

const router = express.Router();

// Validation rules
const eventValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Event title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot be more than 200 characters'),
  body('date')
    .notEmpty()
    .withMessage('Event date is required')
    .isISO8601()
    .withMessage('Please provide a valid date'),
  body('time')
    .trim()
    .notEmpty()
    .withMessage('Event time is required'),
  body('location')
    .trim()
    .notEmpty()
    .withMessage('Location is required'),
  body('category')
    .isIn(['hackathon', 'workshop', 'seminar'])
    .withMessage('Category must be hackathon, workshop, or seminar'),
  body('mode')
    .isIn(['online', 'offline'])
    .withMessage('Mode must be online or offline'),
  body('description')
    .optional()
    .trim(),
  body('registrationLink')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid URL'),
  body('image')
    .optional()
    .trim()
    .isURL()
    .withMessage('Please provide a valid image URL'),
];

// Public routes
router.get('/', getEvents);
router.get('/admin/all', protect, restrictTo('admin', 'superadmin'), getAllEventsForAdmin);
router.get('/:id', getEvent);

// Protected routes
router.post('/', protect, restrictTo('creator', 'admin', 'superadmin'), eventValidation, createEvent);
router.put('/:id', protect, restrictTo('creator', 'admin', 'superadmin'), eventValidation, updateEvent);
router.delete('/:id', protect, restrictTo('creator', 'admin', 'superadmin'), deleteEvent);

module.exports = router;

