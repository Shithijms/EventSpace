const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: admin._id, username: admin.username }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, username: admin.username });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// POST /api/auth/register (setup only - disable in production)
exports.register = async (req, res) => {
  try {
    const { username, password, email, setupKey } = req.body;
    if (setupKey !== process.env.SETUP_KEY) {
      return res.status(403).json({ message: 'Invalid setup key' });
    }
    const admin = await Admin.create({ username, password, email });
    res.status(201).json({ message: 'Admin created', username: admin.username });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Username or email already exists' });
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
