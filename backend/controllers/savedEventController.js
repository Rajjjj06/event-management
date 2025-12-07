const { AppError } = require('../utils/errorHandler');
const asyncHandler = require('../utils/asyncHandler');
const SavedEvent = require('../models/SavedEvent');
const Event = require('../models/Event');

// @desc    Get user's saved events
// @route   GET /api/saved-events
// @access  Private
const getSavedEvents = asyncHandler(async (req, res, next) => {
  const savedEvents = await SavedEvent.find({ user: req.user.id })
    .populate({
      path: 'event',
      populate: {
        path: 'createdBy',
        select: 'name email',
      },
    })
    .sort({ createdAt: -1 });

  const events = savedEvents.map((se) => se.event).filter((e) => e !== null);

  res.status(200).json({
    status: 'success',
    results: events.length,
    data: {
      events,
    },
  });
});

// @desc    Save an event
// @route   POST /api/saved-events/:eventId
// @access  Private
const saveEvent = asyncHandler(async (req, res, next) => {
  const { eventId } = req.params;

  // Check if event exists
  const event = await Event.findById(eventId);
  if (!event) {
    return next(new AppError('No event found with that ID', 404));
  }

  // Check if already saved
  const existingSavedEvent = await SavedEvent.findOne({
    user: req.user.id,
    event: eventId,
  });

  if (existingSavedEvent) {
    return next(new AppError('Event is already saved', 400));
  }

  // Save event
  const savedEvent = await SavedEvent.create({
    user: req.user.id,
    event: eventId,
  });

  await savedEvent.populate({
    path: 'event',
    populate: {
      path: 'createdBy',
      select: 'name email',
    },
  });

  res.status(201).json({
    status: 'success',
    data: {
      savedEvent,
    },
  });
});

// @desc    Unsave an event
// @route   DELETE /api/saved-events/:eventId
// @access  Private
const unsaveEvent = asyncHandler(async (req, res, next) => {
  const { eventId } = req.params;

  const savedEvent = await SavedEvent.findOneAndDelete({
    user: req.user.id,
    event: eventId,
  });

  if (!savedEvent) {
    return next(new AppError('Event is not saved', 404));
  }

  res.status(204).json({
    status: 'success',
    data: null,
  });
});

module.exports = {
  getSavedEvents,
  saveEvent,
  unsaveEvent,
};

