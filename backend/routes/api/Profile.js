const express = require("express");
const router = express.Router();
const User = require("../../models/User");
const Profile = require("../../models/Profile");
const auth = require("../../middleware/auth");
const request = require("request");
const dotenv = require("dotenv");
const axios = require("axios");
dotenv.config();
const { check, validationResult } = require("express-validator");
router.get("/me", auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id }).populate(
      "user",
      ["name", "avatar"]
    );
    if (!profile) {
      return res.status(400).json({ msg: "There is no profile for this user" });
    } else {
      res.json(profile);
    }
  } catch (error) {
    console.log("error", error.message);
    res.status(500).json({ msg: "Internal server error" });
  }
});
router.post(
  "/",
  [
    auth,
    [
      check("Status", "Status is required").not().isEmpty(),
      check("Skill", "Skills is required").not().isEmpty(),
    ],
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const {
      Company,
      Website,
      Location,
      Bio,
      Status,
      Githubusername,
      Skill,
      Youtube,
      Facebook,
      Twitter,
      Instagram,
      Linkedin,
    } = req.body;
    const profileFields = {};

    profileFields.user = req.user;
    if (Githubusername) {
      profileFields.Githubusername = Githubusername;
    }
    if (Company) {
      profileFields.Company = Company;
    }
    if (Website) {
      profileFields.Website = Website;
    }
    if (Location) {
      profileFields.Location = Location;
    }
    if (Bio) {
      profileFields.Bio = Bio;
    }
    if (Status) {
      profileFields.Status = Status;
    }
    if (Skill) {
      profileFields.Skills = Skill.split(",").map((skill) => skill.trim());
    }
    profileFields.social = {};
    if (Youtube) {
      profileFields.social.Youtube = Youtube;
    }
    if (Facebook) {
      profileFields.social.Facebook = Facebook;
    }
    if (Linkedin) {
      profileFields.social.Linkedin = Linkedin;
    }
    if (Twitter) {
      profileFields.social.Twitter = Twitter;
    }
    if (Instagram) {
      profileFields.social.Instagram = Instagram;
    }

    try {
      console.log(req.user.id);
      let profile = await Profile.findById(req.user.id);
      if (profile) {
        profile = await Profile.findOneAndUpdate(
          req.user.id,
          { $set: profileFields },
          { new: true }
        );
        return res.json(profile);
      }
      profile = new Profile(profileFields);
      await profile.save();
      res.json(profile);
    } catch (error) {
      console.log("Error", error.message);
      res.status(500).json({ msg: "Internal Server Error" });
    }
  }
);
router.get("/", async (req, res) => {
  try {
    const profiles = await Profile.find().populate("User", ["name", "avatar"]);
    res.json(profiles);
  } catch (error) {
    console.log("Error", error.message);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});
router.get("/user/:user_id", async (req, res) => {
  try {
    const profile = await Profile.findOne(req.params.user_id).populate("User", [
      "name",
      "avatar",
    ]);
    if (!profile) {
      res.status(400).json({ msg: "No such prfile" });
    }
    res.json(profile);
  } catch (error) {
    console.log("Error", error.message);
    res.status(500).json({ msg: "Internal Server Error" });
  }
});
router.delete("/", auth, async (req, res) => {
  try {
    await Profile.findOneAndDelete(req.user.id);
    await User.findOneAndDelete(req.user.id);
    res.json({ msg: "User deleted" });
  } catch (error) {
    console.log("Error ", error.message);
    res.status(500).json({ msg: "Server Error" });
  }
});
router.put(
  "/experience",
  [
    auth,
    [
      check("Title", "Title is a required field").not().isEmpty(),
      check("Company", "Company is a required field").not().isEmpty(),
      check("From", "From date is required"),
    ],
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
    }
    let { Title, Company, Location, From, To, current, description } = req.body;
    const newExp = ({
      Title,
      Company,
      Location,
      From,
      To,
      current,
      description,
    } = req.body);
    try {
      const allProfiles = await Profile.find({});

      const profile = await Profile.findOne({ User: req.user._id });

      profile.Experience = [];
      profile.Experience.unshift(newExp);
      await profile.save();
      res.json(profile);
    } catch (error) {
      console.log("Error", error.message);
      res.status(500).json({ msg: "Internal Server error" });
    }
  }
);
router.delete("/experience/:expi_id", auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ User: req.user._id });
    console.log("Here", profile.Experience);
    const removeindex = profile.Experience.map((item) => item.id).indexOf(
      req.params.expi_id
    );
    profile.Experience.splice(removeindex, 1);
    await profile.save();
    res.json(profile);
  } catch (error) {
    console.log("Error ", error.message);
    res.status(500).json({ msg: "Internal Server" });
  }
});
router.put(
  "/education",
  [
    auth,
    [
      check("School", "School is a required field").not().isEmpty(),
      check("College", "College is a required field").not().isEmpty(),
      check("From", "From date is required").not().isEmpty(),
      check("Fieldofstudy", "Fieldofstudy is required").not().isEmpty(),
    ],
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
    }
    let { School, College, Fieldofstudy, From, To, current, description } =
      req.body;
    const newEdu = ({
      School,
      College,
      Fieldofstudy,
      From,
      To,
      current,
      description,
    } = req.body);
    try {
      const allProfiles = await Profile.find({});

      const profile = await Profile.findOne({ User: req.user._id });

      profile.Education = [];
      profile.Education.unshift(newEdu);
      await profile.save();
      res.json(profile);
    } catch (error) {
      console.log("Error", error.message);
      res.status(500).json({ msg: "Internal Server error" });
    }
  }
);
router.delete("/education/:edu_id", auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ User: req.user._id });

    const removeindex = profile.Education.map((item) => item.id).indexOf(
      req.params.edu_id
    );
    profile.Education.splice(removeindex, 1);
    await profile.save();
    res.json(profile);
  } catch (error) {
    console.log("Error ", error.message);
    res.status(500).json({ msg: "Internal Server" });
  }
});
router.get("/github/:username", async (req, res) => {
  try {
    const { username } = req.params;
    const url = `https://api.github.com/users/${username}/repos?per_page=55&sort=created:asc&client_id=${process.env.GithubId}&client_secret=${process.env.GithubSecret}`;

    const response = await axios.get(url, {
      headers: { "User-Agent": "node-js" },
    });

    return res.json(response.data);
  } catch (error) {
    console.error("GitHub API error:", error.message);

    if (error.response && error.response.status === 404) {
      return res.status(400).json({ msg: "No profile found" });
    }

    return res.status(500).json({ msg: "Internal Server Error" });
  }
});
module.exports = router;
