const router = require('express').Router();
const auth = require('../middleware/auth');
const {
  createEvent,
  updateEvent,
  deleteEvent,
  getEventRegistrations,
  getAllEventsAdmin
} = require('../controllers/adminController');

// All admin routes are protected
router.use(auth);

router.get('/events', getAllEventsAdmin);
router.post('/events', createEvent);
router.put('/events/:id', updateEvent);
router.delete('/events/:id', deleteEvent);
router.get('/events/:id/registrations', getEventRegistrations);

module.exports = router;
