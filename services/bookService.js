import books from "../data/books.js";

import {
  isNonEmptyString,
  isPositiveInteger
} from "../utils/validator.js";

// Validate an optional text update
const validateOptionalText = (
  value,
  fieldName
) => {
  // Undefined means the field was not provided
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

// Validate an optional positive integer update
const validateOptionalInteger = (
  value,
  fieldName
) => {
  if (value === undefined) {
    return true;
  }

  if (!isPositiveInteger(value)) {
    console.log(
      `Error: ${fieldName} must be a positive whole number.`
    );
    return false;
  }

  return true;
};

// Find a book using its ID
const findBookById = (bookId) => {
  return books.find(
    (book) => book.id === bookId
  );
};

// Check whether an ID already exists
const bookIdExists = (bookId) => {
  return books.some(
    (book) => book.id === bookId
  );
};

// Check whether an ISBN already exists
const isbnExists = (
  isbn,
  ignoredBookId = null
) => {
  return books.some(
    (book) =>
      book.isbn === isbn &&
      book.id !== ignoredBookId
  );
};

// Display all books
const viewAllBooks = () => {
  if (books.length === 0) {
    console.log("No books are registered.");
    return;
  }

  books.forEach((book) => {
    console.log(
      book.id,
      book.title,
      book.author,
      `${book.availableCopies}/${book.totalCopies} available`
    );
  });
};

// Add a new book
const addBook = (newBook) => {
  if (!isPositiveInteger(newBook.id)) {
    console.log(
      "Error: Book ID must be a positive whole number."
    );
    return;
  }

  if (!isNonEmptyString(newBook.title)) {
    console.log(
      "Error: Book title cannot be empty."
    );
    return;
  }

  if (!isNonEmptyString(newBook.author)) {
    console.log(
      "Error: Book author cannot be empty."
    );
    return;
  }

  if (!isNonEmptyString(newBook.category)) {
    console.log(
      "Error: Book category cannot be empty."
    );
    return;
  }

  if (
    !isPositiveInteger(newBook.publicationYear)
  ) {
    console.log(
      "Error: Publication year must be a positive whole number."
    );
    return;
  }

  if (!isNonEmptyString(newBook.isbn)) {
    console.log(
      "Error: Book ISBN cannot be empty."
    );
    return;
  }

  if (!isPositiveInteger(newBook.totalCopies)) {
    console.log(
      "Error: Total copies must be a positive whole number."
    );
    return;
  }

  if (bookIdExists(newBook.id)) {
    console.log(
      "Error: This book ID already exists."
    );
    return;
  }

  const cleanIsbn = newBook.isbn.trim();

  if (isbnExists(cleanIsbn)) {
    console.log(
      "Error: This book ISBN already exists."
    );
    return;
  }

  const bookToAdd = {
    id: newBook.id,
    title: newBook.title.trim(),
    author: newBook.author.trim(),
    category: newBook.category.trim(),
    publicationYear: newBook.publicationYear,
    isbn: cleanIsbn,
    totalCopies: newBook.totalCopies,
    availableCopies: newBook.totalCopies
  };

  books.push(bookToAdd);

  console.log("Book added successfully.");
};

// Search by ID, title, author, or category
const searchBooks = (searchValue) => {
  const searchText = String(searchValue)
    .trim()
    .toLowerCase();

  const matchingBooks = books.filter((book) => {
    const matchesId =
      book.id === Number(searchValue);

    const matchesTitle = book.title
      .toLowerCase()
      .includes(searchText);

    const matchesAuthor = book.author
      .toLowerCase()
      .includes(searchText);

    const matchesCategory = book.category
      .toLowerCase()
      .includes(searchText);

    return (
      matchesId ||
      matchesTitle ||
      matchesAuthor ||
      matchesCategory
    );
  });

  if (matchingBooks.length === 0) {
    console.log("No matching books found.");
    return;
  }

  matchingBooks.forEach((book) => {
    console.log(
      book.id,
      book.title,
      book.author,
      book.category
    );
  });
};

// Update an existing book
const updateBook = (bookId, updates) => {
  const book = findBookById(bookId);

  if (!book) {
    console.log("Error: Book not found.");
    return;
  }

  const titleIsValid = validateOptionalText(
    updates.title,
    "Title"
  );

  const authorIsValid = validateOptionalText(
    updates.author,
    "Author"
  );

  const categoryIsValid = validateOptionalText(
    updates.category,
    "Category"
  );

  const isbnIsValid = validateOptionalText(
    updates.isbn,
    "ISBN"
  );

  const yearIsValid = validateOptionalInteger(
    updates.publicationYear,
    "Publication year"
  );

  const copiesAreValid = validateOptionalInteger(
    updates.totalCopies,
    "Total copies"
  );

  if (
    !titleIsValid ||
    !authorIsValid ||
    !categoryIsValid ||
    !isbnIsValid ||
    !yearIsValid ||
    !copiesAreValid
  ) {
    return;
  }

  let cleanIsbn;

  if (updates.isbn !== undefined) {
    cleanIsbn = updates.isbn.trim();

    if (isbnExists(cleanIsbn, bookId)) {
      console.log(
        "Error: This book ISBN already exists."
      );
      return;
    }
  }

  if (updates.totalCopies !== undefined) {
    const borrowedCopies =
      book.totalCopies - book.availableCopies;

    if (updates.totalCopies < borrowedCopies) {
      console.log(
        "Error: Total copies cannot be less than the copies currently borrowed."
      );
      return;
    }
  }

  if (updates.title !== undefined) {
    book.title = updates.title.trim();
  }

  if (updates.author !== undefined) {
    book.author = updates.author.trim();
  }

  if (updates.category !== undefined) {
    book.category = updates.category.trim();
  }

  if (updates.publicationYear !== undefined) {
    book.publicationYear =
      updates.publicationYear;
  }

  if (updates.isbn !== undefined) {
    book.isbn = cleanIsbn;
  }

  if (updates.totalCopies !== undefined) {
    const borrowedCopies =
      book.totalCopies - book.availableCopies;

    book.totalCopies = updates.totalCopies;

    book.availableCopies =
      updates.totalCopies - borrowedCopies;
  }

  console.log("Book updated successfully.");
};

// Delete only when every copy is returned
const deleteBook = (bookId) => {
  const bookIndex = books.findIndex(
    (book) => book.id === bookId
  );

  if (bookIndex === -1) {
    console.log("Error: Book not found.");
    return;
  }

  const book = books[bookIndex];

  if (
    book.availableCopies !== book.totalCopies
  ) {
    console.log(
      "Error: This book cannot be deleted because some copies are borrowed."
    );
    return;
  }

  books.splice(bookIndex, 1);

  console.log(
    `Book deleted successfully: ${book.title}`
  );
};

export {
  viewAllBooks,
  addBook,
  searchBooks,
  updateBook,
  deleteBook
};