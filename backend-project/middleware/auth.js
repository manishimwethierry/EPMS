// Authentication middleware - checks if user has an active session
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  return res.status(401).json({ message: "Unauthorized. Please login first." });
};

module.exports = { isAuthenticated };
