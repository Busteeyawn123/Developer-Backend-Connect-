const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDb = require("./config/db.js");
const bodyParser = require("body-parser");
const users = require("./routes/api/Users");
const profile = require("./routes/api/Profile");
const posts = require("./routes/api/Posts");
const auth = require("./routes/api/auth.js");
const passport = require("passport");
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users", users);
app.use("/api/profile", profile);
app.use("/api/posts", posts);
app.use("/api/auth", auth);
app.use(passport.initialize());
require("./config/passport.js")(passport);
app.listen(port, () => {
  connectDb();
  console.log(`Server started on port ${port}`);
});
