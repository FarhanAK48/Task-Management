const jwt = require('jsonwebtoken');
const User = require('../models/User');

const roleCheck = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, "mySuperSecretKey123");

      const user = await User.findByPk(decoded.id);
      if (!user) return res.status(404).json({ error: 'User not found' });

      if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({ error: 'Forbidden: Insufficient role' });
      }

      req.user = user;
      next();
    } catch (err) {
      console.error(err);
      res.status(401).json({ error: 'Invalid token' });
    }
  };
};

module.exports = roleCheck;
