const validator = require("validator");
const isEmpty = require("./is-empty");

module.exports = function validateLoginInput(data) {
  let errors = {};
  console.log("Here is isEmpty", isEmpty);

  data.email = !isEmpty(data.email) ? data.email : "";
  data.password = !isEmpty(data.password) ? data.password : "";

  if (validator.isEmpty(data.email)) {
    errors.email = "Email is a required field";
  }
  if (!validator.isEmail(data.email)) {
    errors.email = "Email is not valid";
  }
  if (validator.isEmpty(data.password)) {
    errors.password = "password is a required field";
  }
  if (!validator.isLength(data.password, { min: 2, max: 30 })) {
    errors.password = "Password should be between 2 to 30 characters";
  }
  return {
    errors,
    isValid: isEmpty(errors),
  };
};
