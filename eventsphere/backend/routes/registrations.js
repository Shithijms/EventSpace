const router = require('express').Router();
const { registerForEvent } = require('../controllers/registrationController');

router.post('/:eventId', registerForEvent);

module.exports = router;
