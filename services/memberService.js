import members from "../data/members.js";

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
  // Member ID must be a positive whole number
  if (
    !Number.isInteger(newMember.id) ||
    newMember.id <= 0
  ) {
    console.log(
      "Error: Member ID must be a positive whole number."
    );
    return;
  }

  // Check duplicate ID
  const duplicateId = members.some(
    (member) => member.id === newMember.id
  );

  if (duplicateId) {
    console.log("Error: This member ID already exists.");
    return;
  }

  // Check first name
  if (
    typeof newMember.firstName !== "string" ||
    newMember.firstName.trim() === ""
  ) {
    console.log("Error: First name cannot be empty.");
    return;
  }

  // Check last name
  if (
    typeof newMember.lastName !== "string" ||
    newMember.lastName.trim() === ""
  ) {
    console.log("Error: Last name cannot be empty.");
    return;
  }

  // Check email
  if (
    typeof newMember.email !== "string" ||
    !newMember.email.includes("@") ||
    !newMember.email.includes(".")
  ) {
    console.log("Error: Please enter a valid email.");
    return;
  }

  const cleanEmail = newMember.email
    .trim()
    .toLowerCase();

  // Check duplicate email
  const duplicateEmail = members.some(
    (member) =>
      member.email.toLowerCase() === cleanEmail
  );

  if (duplicateEmail) {
    console.log("Error: This email already exists.");
    return;
  }

  // Check phone
  if (
    typeof newMember.phone !== "string" ||
    newMember.phone.trim() === ""
  ) {
    console.log("Error: Phone number cannot be empty.");
    return;
  }

  const cleanPhone = newMember.phone.trim();

  // Check duplicate phone
  const duplicatePhone = members.some(
    (member) => member.phone === cleanPhone
  );

  if (duplicatePhone) {
    console.log(
      "Error: This phone number already exists."
    );
    return;
  }

  // Create the completed member record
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

  const matchingMembers = members.filter((member) => {
    const fullName =
      `${member.firstName} ${member.lastName}`;

    const matchesId =
      member.id === Number(searchValue);

    const matchesName = fullName
      .toLowerCase()
      .includes(searchText);

    const matchesEmail = member.email
      .toLowerCase()
      .includes(searchText);

    return (
      matchesId ||
      matchesName ||
      matchesEmail
    );
  });

  if (matchingMembers.length === 0) {
    console.log("No matching members found.");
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
  const member = members.find(
    (member) => member.id === memberId
  );

  if (!member) {
    console.log("Error: Member not found.");
    return;
  }

  // Validate a new first name when provided
  if (
    updates.firstName !== undefined &&
    (
      typeof updates.firstName !== "string" ||
      updates.firstName.trim() === ""
    )
  ) {
    console.log("Error: First name cannot be empty.");
    return;
  }

  // Validate a new last name when provided
  if (
    updates.lastName !== undefined &&
    (
      typeof updates.lastName !== "string" ||
      updates.lastName.trim() === ""
    )
  ) {
    console.log("Error: Last name cannot be empty.");
    return;
  }

  // Validate and check a new email
  let cleanEmail;

  if (updates.email !== undefined) {
    if (
      typeof updates.email !== "string" ||
      !updates.email.includes("@") ||
      !updates.email.includes(".")
    ) {
      console.log("Error: Please enter a valid email.");
      return;
    }

    cleanEmail = updates.email
      .trim()
      .toLowerCase();

    const duplicateEmail = members.some(
      (otherMember) =>
        otherMember.email.toLowerCase() === cleanEmail &&
        otherMember.id !== memberId
    );

    if (duplicateEmail) {
      console.log("Error: This email already exists.");
      return;
    }
  }

  // Validate and check a new phone
  let cleanPhone;

  if (updates.phone !== undefined) {
    if (
      typeof updates.phone !== "string" ||
      updates.phone.trim() === ""
    ) {
      console.log("Error: Phone number cannot be empty.");
      return;
    }

    cleanPhone = updates.phone.trim();

    const duplicatePhone = members.some(
      (otherMember) =>
        otherMember.phone === cleanPhone &&
        otherMember.id !== memberId
    );

    if (duplicatePhone) {
      console.log(
        "Error: This phone number already exists."
      );
      return;
    }
  }

  // Apply only the information that was provided
  if (updates.firstName !== undefined) {
    member.firstName = updates.firstName.trim();
  }

  if (updates.lastName !== undefined) {
    member.lastName = updates.lastName.trim();
  }

  if (updates.email !== undefined) {
    member.email = cleanEmail;
  }

  if (updates.phone !== undefined) {
    member.phone = cleanPhone;
  }

  console.log("Member updated successfully.");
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