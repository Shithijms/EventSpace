// Simple API key middleware for admin routes
// In production, replace with JWT-based auth

const adminAuth = (req, res, next) => {
  const apiKey = req.headers['x-admin-key'];

  if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ message: 'Unauthorized: Invalid or missing admin key' });
  }

  next();
};

module.exports = adminAuth;
