const express = require('express');
const router = express.Router();
const { registerForEvent } = require('../controllers/registrationController');

// Public route
router.post('/:id/register', registerForEvent);

module.exports = router;
