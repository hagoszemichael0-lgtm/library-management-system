import books from "../data/books.js";
import members from "../data/members.js";

// Find the member and book needed for borrowing or returning
const getMemberAndBook = (memberId, bookId) => {
  const member = members.find(
    (member) => member.id === memberId
  );

  if (!member) {
    console.log("Error: Member not found.");
    return null;
  }

  const book = books.find(
    (book) => book.id === bookId
  );

  if (!book) {
    console.log("Error: Book not found.");
    return null;
  }

  return {
    member,
    book
  };
};

// Borrow a book
const borrowBook = (memberId, bookId) => {
  const result = getMemberAndBook(
    memberId,
    bookId
  );

  if (!result) {
    return;
  }

  const { member, book } = result;

  if (book.availableCopies <= 0) {
    console.log("Error: No available copies.");
    return;
  }

  const alreadyBorrowed =
    member.borrowedBooks.includes(bookId);

  if (alreadyBorrowed) {
    console.log(
      "Error: This member has already borrowed this book."
    );
    return;
  }

  book.availableCopies -= 1;
  member.borrowedBooks.push(bookId);

  console.log(
    `${member.firstName} borrowed "${book.title}" successfully.`
  );
};

// Return a borrowed book
const returnBook = (memberId, bookId) => {
  const result = getMemberAndBook(
    memberId,
    bookId
  );

  if (!result) {
    return;
  }

  const { member, book } = result;

  const borrowedBookIndex =
    member.borrowedBooks.findIndex(
      (borrowedBookId) =>
        borrowedBookId === bookId
    );

  if (borrowedBookIndex === -1) {
    console.log(
      "Error: This member did not borrow this book."
    );
    return;
  }

  book.availableCopies += 1;

  member.borrowedBooks.splice(
    borrowedBookIndex,
    1
  );

  console.log(
    `${member.firstName} returned "${book.title}" successfully.`
  );
};

export {
  borrowBook,
  returnBook
};