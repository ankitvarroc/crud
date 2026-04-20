const jwt = require("jsonwebtoken");

module.exports = (role) => {
  return (req, res, next) => {
    const authHeader = req.header("Authorization");
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ msg: "No token provided" });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (role && decoded.role !== role) {
        return res.status(403).json({ msg: "Forbidden: Access denied" });
      }

      req.user = decoded;
      next();
    } catch (error) {
      console.error(error.message);
      res.status(401).json({ msg: "Invalid or expired token" });
    }
  };
};