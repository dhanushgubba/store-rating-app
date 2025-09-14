const jwt = require('jsonwebtoken');

const auth = (roles = []) => {
  return (req, res, next) => {
    // roles param can be a string or array
    if (typeof roles === 'string') roles = [roles];

    const token = req.header('x-auth-token');
    if (!token)
      return res.status(401).json({ msg: 'No token, authorization denied' });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      if (roles.length && !roles.includes(req.user.role)) {
        return res
          .status(403)
          .json({ msg: 'Access denied: insufficient permissions' });
      }

      next();
    } catch (err) {
      res.status(401).json({ msg: 'Token is not valid' });
    }
  };
};

module.exports = auth;
