const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config');

// every gig route goes through this, so a request without a valid JWT never reaches the controller
function checkToken(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Access denied: no token provided' });
  }

  try {
    const payload = jwt.verify(token, jwtSecret);
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Access denied: token is invalid or expired' });
  }
}

module.exports = checkToken;
