const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
module.exports = function (req, res, next) {
  const token = req.header("x-auth-token");
  if (!token) {
    return res.status(401).json({ msg: "No token" });
  }
  try {
    const decoded = jwt.verify(token, process.env.Secretkey);
    if (!decoded.user) {
      console.log("user ", decoded.user);
    }

    req.user = decoded.user;
    next();
  } catch (error) {
    console.log(error.message);
    return res.status(401).json({ msg: "Invalid token" });
  }
};
