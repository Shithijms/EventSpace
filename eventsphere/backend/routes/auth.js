const router = require('express').Router();
const { login, register } = require('../controllers/authController');

router.post('/login', login);
router.post('/register', register); // Protected by SETUP_KEY

module.exports = router;
