const express = require("express");
const router = express.Router();
const User = require("../../models/User");
const gravatar = require("gravatar");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const passport = require("passport");
const register = require("../../validation/register");
const validateRegisterInput = require("../../validation/register");
const vaildateLoginInput = require("../../validation/login");
router.get("/test", (req, res) => res.json({ msg: "Users route working" }));
router.post("/register", (req, res) => {
  const { errors, isValid } = validateRegisterInput(req.body);

  if (!isValid) {
    return res.status(400).json(errors);
  }
  User.findOne({ email: req.body.email }).then((user) => {
    if (user) {
      return res.status(400).json({ error: "Email already exists" });
    } else {
      const avatar = gravatar.url(req.body.email, {
        s: "200",
        r: "pg",
        d: "mm",
      });
      const newUser = new User({
        name: req.body.name,
        email: req.body.email,
        avatar,
        password: req.body.password,
      });

      bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(newUser.password, salt, (err, hash) => {
          if (err) {
            console.log("Error = ", err);
          }
          newUser.password = hash;
          newUser
            .save()
            .then((user) => res.json(user))
            .catch((err) => console.log(err));
        });
      });
    }
  });
});
router.post("/login", (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  console.log(typeof vaildateLoginInput);
  const { errors, isValid } = vaildateLoginInput(req.body);
  if (!isValid) {
    return res.status(400).json(errors);
  }
  User.findOne({ email }).then((user) => {
    if (!user) {
      errors.email = "User does not exist";
      return res.json({ errors });
    }
    bcrypt.compare(password, user.password).then((isTrue) => {
      if (isTrue) {
        const payload = {
          user: { id: user.id, name: user.name, avatar: user.avatar },
        };
        console.log("payload", payload);
        jwt.sign(
          payload,
          process.env.Secretkey,
          { expiresIn: 3600 },
          (err, token) => {
            if (err) {
              return res.json({ msg: "Error" });
            } else {
              return res.json({ succes: true, token: "Bearer " + token });
            }
          }
        );
      } else {
        errors.password = "Password is Incorrect";
        return res.json({ errors });
      }
    });
  });
});
router.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    return res.json({
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
    });
  }
);
router.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    res.json({ msg: "success" });
  }
);
module.exports = router;
