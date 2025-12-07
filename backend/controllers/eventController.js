const { AppError } = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');
const Event = require('../models/Event');
const { validationResult } = require('express-validator');

// @desc    Get all events (with optional filters)
// @route   GET /api/events
// @access  Public
const getEvents = asyncHandler(async (req, res, next) => {
  const { search, category, mode, date } = req.query;

  // Build query
  const query = {};

  if (search) {
    query.$text = { $search: search };
  }

  if (category && category !== 'all') {
    query.category = category;
  }

  if (mode && mode !== 'all') {
    query.mode = mode;
  }

  if (date) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    query.date = { $gte: startOfDay, $lte: endOfDay };
  }

  // Execute query
  let eventsQuery = Event.find(query).populate('createdBy', 'name email').sort({ date: 1 });

  // If search is provided, sort by text score
  if (search) {
    eventsQuery = eventsQuery.sort({ score: { $meta: 'textScore' } });
  }

  const events = await eventsQuery;

  res.status(200).json({
    status: 'success',
    results: events.length,
    data: {
      events,
    },
  });
});

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
const getEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id).populate('createdBy', 'name email');

  if (!event) {
    return next(new AppError('No event found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      event,
    },
  });
});

// @desc    Create new event
// @route   POST /api/events
// @access  Private (Creator, Admin, SuperAdmin)
const createEvent = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'fail',
      errors: errors.array(),
    });
  }

  const eventData = {
    ...req.body,
    createdBy: req.user.id,
  };

  const event = await Event.create(eventData);

  await event.populate('createdBy', 'name email');

  res.status(201).json({
    status: 'success',
    data: {
      event,
    },
  });
});

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private (Creator, Admin, SuperAdmin)
const updateEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return next(new AppError('No event found with that ID', 404));
  }

  // Check if user is the creator or has admin privileges
  if (event.createdBy.toString() !== req.user.id && !['admin', 'superadmin'].includes(req.user.role)) {
    return next(
      new AppError('You do not have permission to update this event', 403)
    );
  }

  const updatedEvent = await Event.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true,
    }
  ).populate('createdBy', 'name email');

  res.status(200).json({
    status: 'success',
    data: {
      event: updatedEvent,
    },
  });
});

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private (Creator, Admin, SuperAdmin)
const deleteEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return next(new AppError('No event found with that ID', 404));
  }

  // Check if user is the creator or has admin privileges
  if (event.createdBy.toString() !== req.user.id && !['admin', 'superadmin'].includes(req.user.role)) {
    return next(
      new AppError('You do not have permission to delete this event', 403)
    );
  }

  await Event.findByIdAndDelete(req.params.id);

  res.status(204).json({
    status: 'success',
    data: null,
  });
});

// @desc    Get all events for admin dashboard
// @route   GET /api/events/admin/all
// @access  Private (Admin, SuperAdmin)
const getAllEventsForAdmin = asyncHandler(async (req, res, next) => {
  const events = await Event.find()
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 });

  res.status(200).json({
    status: 'success',
    results: events.length,
    data: {
      events,
    },
  });
});

module.exports = {
  getEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
  getAllEventsForAdmin,
};

