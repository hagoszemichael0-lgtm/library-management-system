// Check whether a value is non-empty text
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

// Perform simple email validation
const isValidEmail = (email) => {
  return (
    typeof email === "string" &&
    email.includes("@") &&
    email.includes(".")
  );
};

export {
  isNonEmptyString,
  isPositiveInteger,
  isValidEmail
};