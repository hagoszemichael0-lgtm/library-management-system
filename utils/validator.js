// Check whether a value is meaningful text
const isNonEmptyString = (value) => {
  return (
    typeof value === "string" &&
    value.trim() !== ""
  );
};

// Check whether a value is a positive whole number
const isPositiveInteger = (value) => {
  return (
    Number.isInteger(value) &&
    value > 0
  );
};

// Check the basic structure of an email
const isValidEmail = (email) => {
  return (
    isNonEmptyString(email) &&
    email.includes("@") &&
    email.includes(".")
  );
};

export {
  isNonEmptyString,
  isPositiveInteger,
  isValidEmail
};