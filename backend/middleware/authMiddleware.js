const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const token = req.headers['authorization'];

  if (!token)
    return res.status(401).json({ msg: "No token provided" });

  try {
    const bearer = token.split(" ");
    const actualToken = bearer[1];

    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
    req.userId = decoded.id;

    next();

  } catch (err) {
    return res.status(401).json({ msg: "Invalid or expired token" });
  }
};
