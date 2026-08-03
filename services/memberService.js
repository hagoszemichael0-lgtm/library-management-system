import members from "../data/members.js";

import {
  isNonEmptyString,
  isPositiveInteger,
  isValidEmail
} from "../utils/validator.js";

// Find one member by ID
const findMemberById = (memberId) => {
  return members.find(
    (member) => member.id === memberId
  );
};

// Check whether a member ID already exists
const memberIdExists = (memberId) => {
  return members.some(
    (member) => member.id === memberId
  );
};

// Check whether an email belongs to another member
const emailExists = (
  email,
  ignoredMemberId = null
) => {
  return members.some(
    (member) =>
      member.email.toLowerCase() ===
        email.toLowerCase() &&
      member.id !== ignoredMemberId
  );
};

// Check whether a phone belongs to another member
const phoneExists = (
  phone,
  ignoredMemberId = null
) => {
  return members.some(
    (member) =>
      member.phone === phone &&
      member.id !== ignoredMemberId
  );
};

// Validate optional text during an update
const validateOptionalText = (
  value,
  fieldName
) => {
  if (value === undefined) {
    return true;
  }

  if (!isNonEmptyString(value)) {
    console.log(
      `Error: ${fieldName} cannot be empty.`
    );
    return false;
  }

  return true;
};

// Display all registered members
const viewMembers = () => {
  if (members.length === 0) {
    console.log("No members are registered.");
    return;
  }

  members.forEach((member) => {
    console.log(
      member.id,
      member.firstName,
      member.lastName,
      member.email,
      member.phone,
      `Borrowed books: ${member.borrowedBooks.length}`
    );
  });
};

// Register a new member
const registerMember = (newMember) => {
  if (!isPositiveInteger(newMember.id)) {
    console.log(
      "Error: Member ID must be a positive whole number."
    );
    return;
  }

  if (memberIdExists(newMember.id)) {
    console.log(
      "Error: This member ID already exists."
    );
    return;
  }

  if (!isNonEmptyString(newMember.firstName)) {
    console.log(
      "Error: First name cannot be empty."
    );
    return;
  }

  if (!isNonEmptyString(newMember.lastName)) {
    console.log(
      "Error: Last name cannot be empty."
    );
    return;
  }

  if (!isValidEmail(newMember.email)) {
    console.log(
      "Error: Please enter a valid email."
    );
    return;
  }

  if (!isNonEmptyString(newMember.phone)) {
    console.log(
      "Error: Phone number cannot be empty."
    );
    return;
  }

  const cleanEmail = newMember.email
    .trim()
    .toLowerCase();

  const cleanPhone = newMember.phone.trim();

  if (emailExists(cleanEmail)) {
    console.log(
      "Error: This email already exists."
    );
    return;
  }

  if (phoneExists(cleanPhone)) {
    console.log(
      "Error: This phone number already exists."
    );
    return;
  }

  const memberToAdd = {
    id: newMember.id,
    firstName: newMember.firstName.trim(),
    lastName: newMember.lastName.trim(),
    email: cleanEmail,
    phone: cleanPhone,
    borrowedBooks: []
  };

  members.push(memberToAdd);

  console.log("Member registered successfully.");
};

// Search by ID, full name, or email
const searchMembers = (searchValue) => {
  const searchText = String(searchValue)
    .trim()
    .toLowerCase();

  const matchingMembers = members.filter(
    (member) => {
      const fullName =
        `${member.firstName} ${member.lastName}`
          .toLowerCase();

      const matchesId =
        member.id === Number(searchValue);

      const matchesName =
        fullName.includes(searchText);

      const matchesEmail =
        member.email
          .toLowerCase()
          .includes(searchText);

      return (
        matchesId ||
        matchesName ||
        matchesEmail
      );
    }
  );

  if (matchingMembers.length === 0) {
    console.log(
      "No matching members found."
    );
    return;
  }

  matchingMembers.forEach((member) => {
    console.log(
      member.id,
      member.firstName,
      member.lastName,
      member.email,
      member.phone
    );
  });
};

// Update an existing member
const updateMember = (memberId, updates) => {
  const member = findMemberById(memberId);

  if (!member) {
    console.log("Error: Member not found.");
    return;
  }

  const firstNameIsValid =
    validateOptionalText(
      updates.firstName,
      "First name"
    );

  const lastNameIsValid =
    validateOptionalText(
      updates.lastName,
      "Last name"
    );

  const phoneIsValid =
    validateOptionalText(
      updates.phone,
      "Phone number"
    );

  if (
    !firstNameIsValid ||
    !lastNameIsValid ||
    !phoneIsValid
  ) {
    return;
  }

  if (
    updates.email !== undefined &&
    !isValidEmail(updates.email)
  ) {
    console.log(
      "Error: Please enter a valid email."
    );
    return;
  }

  let cleanEmail;
  let cleanPhone;

  if (updates.email !== undefined) {
    cleanEmail = updates.email
      .trim()
      .toLowerCase();

    if (emailExists(cleanEmail, memberId)) {
      console.log(
        "Error: This email already exists."
      );
      return;
    }
  }

  if (updates.phone !== undefined) {
    cleanPhone = updates.phone.trim();

    if (phoneExists(cleanPhone, memberId)) {
      console.log(
        "Error: This phone number already exists."
      );
      return;
    }
  }

  if (updates.firstName !== undefined) {
    member.firstName =
      updates.firstName.trim();
  }

  if (updates.lastName !== undefined) {
    member.lastName =
      updates.lastName.trim();
  }

  if (updates.email !== undefined) {
    member.email = cleanEmail;
  }

  if (updates.phone !== undefined) {
    member.phone = cleanPhone;
  }

  console.log(
    "Member updated successfully."
  );
};

// Remove a member only when no books are borrowed
const removeMember = (memberId) => {
  const memberIndex = members.findIndex(
    (member) => member.id === memberId
  );

  if (memberIndex === -1) {
    console.log("Error: Member not found.");
    return;
  }

  const member = members[memberIndex];

  if (member.borrowedBooks.length > 0) {
    console.log(
      "Error: This member cannot be removed because they still have borrowed books."
    );
    return;
  }

  members.splice(memberIndex, 1);

  console.log(
    `Member removed successfully: ${member.firstName} ${member.lastName}`
  );
};

export {
  viewMembers,
  registerMember,
  searchMembers,
  updateMember,
  removeMember
};