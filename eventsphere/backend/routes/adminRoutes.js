const express = require('express');
const router = express.Router();
const {
  createEvent,
  updateEvent,
  deleteEvent,
  getAllEvents,
} = require('../controllers/eventController');
const {
  getRegistrations,
  getAllRegistrations,
} = require('../controllers/registrationController');
const adminAuth = require('../middleware/adminAuth');

// All admin routes are protected
router.use(adminAuth);

// Event management
router.get('/events', getAllEvents);
router.post('/events', createEvent);
router.put('/events/:id', updateEvent);
router.delete('/events/:id', deleteEvent);

// Registration views
router.get('/events/:id/registrations', getRegistrations);
router.get('/registrations', getAllRegistrations);

module.exports = router;
