const express = require("express");
const router = express.Router();
const auth = require("../../middleware/auth");
const User = require("../../config/User");
console.log("Midleware", auth);
router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.send(user);
  } catch (error) {
    console.log("Error", error.message);
    res.status(500).json({ msg: "Internal Server error" });
  }
});
module.exports = router;
