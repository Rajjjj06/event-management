const express = require('express');
const {
  getSavedEvents,
  saveEvent,
  unsaveEvent,
} = require('../controllers/savedEventController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get('/', getSavedEvents);
router.post('/:eventId', saveEvent);
router.delete('/:eventId', unsaveEvent);

module.exports = router;

