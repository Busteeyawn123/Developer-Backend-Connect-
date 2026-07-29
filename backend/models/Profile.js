const mongoose = require("mongoose");
const ProfileSchema = new mongoose.Schema({
  User: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
  },
  Comapny: {
    type: String,
  },
  Skills: {
    type: [String],
  },
  Location: {
    type: String,
  },
  Website: {
    type: String,
  },
  Status: {
    type: String,
    required: true,
  },
  Bio: {
    type: String,
  },
  Githubusername: {
    type: String,
  },
  Experience: [
    {
      Title: {
        type: String,
        required: true,
      },
      Company: {
        type: String,
        required: true,
      },
      Location: {
        type: String,
      },
      From: {
        type: Date,
        required: true,
      },
      To: {
        type: Date,
        required: true,
      },
      current: {
        type: Boolean,
        default: false,
      },
      description: {
        type: String,
      },
    },
  ],
  Education: [
    {
      School: {
        type: String,
        required: true,
      },
      College: {
        type: String,
        required: true,
      },
      Fieldofstudy: {
        type: String,
        required: true,
      },
      From: {
        type: Date,
        required: true,
      },
      To: {
        type: Date,
        required: true,
      },
      current: {
        type: String,
        required: true,
      },
      description: {
        type: String,
      },
    },
  ],
  Social: [
    {
      Facebook: {
        type: String,
      },
      Instagram: {
        type: String,
      },
      Linkedin: {
        type: String,
      },
      Twitter: {
        type: String,
      },
    },
  ],
  Date: {
    type: Date,
    default: Date.now,
  },
});
module.exports = Profile = mongoose.model("Profile", ProfileSchema);
