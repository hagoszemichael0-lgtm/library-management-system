import books from "../data/books.js";
import members from "../data/members.js";

// Display general library statistics
const showLibraryStatistics = () => {
  const totalTitles = books.length;

  const totalCopies = books.reduce(
    (total, book) => total + book.totalCopies,
    0
  );

  const availableCopies = books.reduce(
    (total, book) => total + book.availableCopies,
    0
  );

  const registeredMembers = members.length;

  const activeBorrows = members.reduce(
    (total, member) =>
      total + member.borrowedBooks.length,
    0
  );

  const allBooksAvailable = books.every(
    (book) => book.availableCopies > 0
  );

  console.log(`Total book titles: ${totalTitles}`);
  console.log(`Total book copies: ${totalCopies}`);
  console.log(`Available copies: ${availableCopies}`);
  console.log(`Registered members: ${registeredMembers}`);
  console.log(`Active borrowed books: ${activeBorrows}`);
  console.log(
    `Every title has an available copy: ${allBooksAvailable}`
  );
};

// Display only book titles using map()
const showBookTitles = () => {
  const titles = books.map(
    (book) => book.title
  );

  console.log("\n--- BOOK TITLES ---");

  titles.forEach((title) => {
    console.log(title);
  });
};

// Display books published after a selected year
const showBooksAfterYear = (year) => {
  const matchingBooks = books.filter(
    (book) => book.publicationYear > year
  );

  if (matchingBooks.length === 0) {
    console.log(
      `No books were published after ${year}.`
    );
    return;
  }

  matchingBooks.forEach((book) => {
    console.log(
      book.id,
      book.title,
      book.publicationYear
    );
  });
};

// Display books with no available copies
const showUnavailableBooks = () => {
  const unavailableBooks = books.filter(
    (book) => book.availableCopies === 0
  );

  if (unavailableBooks.length === 0) {
    console.log(
      "All book titles currently have available copies."
    );
    return;
  }

  unavailableBooks.forEach((book) => {
    console.log(
      book.id,
      book.title,
      "Unavailable"
    );
  });
};

// Display members who currently have borrowed books
const showMembersWithActiveBorrows = () => {
  const activeMembers = members.filter(
    (member) => member.borrowedBooks.length > 0
  );

  if (activeMembers.length === 0) {
    console.log(
      "No members currently have borrowed books."
    );
    return;
  }

  activeMembers.forEach((member) => {
    console.log(
      member.id,
      `${member.firstName} ${member.lastName}`,
      `Borrowed book IDs: ${member.borrowedBooks.join(", ")}`
    );
  });
};

// Group books according to category
const showBooksByCategory = () => {
  const categoryGroups = books.reduce(
    (groups, book) => {
      if (!groups[book.category]) {
        groups[book.category] = [];
      }

      groups[book.category].push(book.title);

      return groups;
    },
    {}
  );

  Object.entries(categoryGroups).forEach(
    ([category, titles]) => {
      console.log(`\n${category}`);

      titles.forEach((title) => {
        console.log(`- ${title}`);
      });
    }
  );
};

// Show the most common category among active loans
const showMostBorrowedCategory = () => {
  const categoryCounts = {};

  members.forEach((member) => {
    member.borrowedBooks.forEach((bookId) => {
      const book = books.find(
        (book) => book.id === bookId
      );

      if (book) {
        if (!categoryCounts[book.category]) {
          categoryCounts[book.category] = 0;
        }

        categoryCounts[book.category] += 1;
      }
    });
  });

  const categoryEntries =
    Object.entries(categoryCounts);

  if (categoryEntries.length === 0) {
    console.log(
      "There are no active loans for category analysis."
    );
    return;
  }

  const mostBorrowed = categoryEntries.reduce(
    (highest, current) => {
      return current[1] > highest[1]
        ? current
        : highest;
    }
  );

  console.log(
    `Most borrowed category among active loans: ${mostBorrowed[0]} (${mostBorrowed[1]} loans)`
  );
};

export {
  showLibraryStatistics,
  showBookTitles,
  showBooksAfterYear,
  showUnavailableBooks,
  showMembersWithActiveBorrows,
  showBooksByCategory,
  showMostBorrowedCategory
};