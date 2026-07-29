const isEmpty = (value) => {
  console.log("Is empty being called");
  const result =
    value === undefined ||
    value === null ||
    (typeof value === "object" && Object.keys(value).length === 0) ||
    (typeof value === "string" && value.trim().length === 0);

  console.log("isEmpty result:", result);
  return result; // <- Return the boolean result!
};
module.exports = isEmpty;
