import {
  viewAllBooks,
  addBook,
  searchBooks,
  updateBook,
  deleteBook
} from "./services/bookService.js";

import {
  viewMembers,
  registerMember,
  searchMembers,
  updateMember,
  removeMember
} from "./services/memberService.js";

import {
  borrowBook,
  returnBook
} from "./services/borrowService.js";

import {
  showLibraryStatistics,
  showBookTitles,
  showBooksAfterYear,
  showUnavailableBooks,
  showMembersWithActiveBorrows,
  showBooksByCategory,
  showMostBorrowedCategory
} from "./services/reportService.js";

console.log("\n==============================");
console.log(" LIBRARY MANAGEMENT SYSTEM");
console.log("==============================");

// Display initial information
console.log("\n--- INITIAL BOOKS ---");
viewAllBooks();

console.log("\n--- INITIAL MEMBERS ---");
viewMembers();

// Add a new book
console.log("\n--- ADD BOOK ---");

addBook({
  id: 4,
  title: "On the Incarnation",
  author: "Athanasius of Alexandria",
  category: "Christian Theology",
  publicationYear: 2011,
  isbn: "9780000000004",
  totalCopies: 3
});

// Add a new member
console.log("\n--- REGISTER MEMBER ---");

registerMember({
  id: 104,
  firstName: "Selamawit",
  lastName: "Kebede",
  email: "selamawit.kebede@example.com",
  phone: "0911000004"
});

// Search tests
console.log("\n--- SEARCH BOOK ---");
searchBooks("Augustine");

console.log("\n--- SEARCH MEMBER ---");
searchMembers("Selamawit");

// Update tests
console.log("\n--- UPDATE BOOK ---");

updateBook(4, {
  totalCopies: 5
});

console.log("\n--- UPDATE MEMBER ---");

updateMember(104, {
  phone: "0922000004"
});

// Borrow books
console.log("\n--- BORROW BOOKS ---");

borrowBook(101, 1);
borrowBook(102, 2);
borrowBook(104, 4);

// Display borrowing results
console.log("\n--- BOOKS AFTER BORROWING ---");
viewAllBooks();

console.log("\n--- MEMBERS AFTER BORROWING ---");
viewMembers();

// Reports
console.log("\n--- LIBRARY STATISTICS ---");
showLibraryStatistics();

console.log("\n--- BOOK TITLES ---");
showBookTitles();

console.log("\n--- BOOKS AFTER YEAR 2000 ---");
showBooksAfterYear(2000);

console.log("\n--- UNAVAILABLE BOOKS ---");
showUnavailableBooks();

console.log("\n--- ACTIVE BORROWERS ---");
showMembersWithActiveBorrows();

console.log("\n--- BOOKS BY CATEGORY ---");
showBooksByCategory();

console.log("\n--- MOST BORROWED CATEGORY ---");
showMostBorrowedCategory();

// Test protected deletion
console.log("\n--- PROTECTED BOOK DELETION ---");
deleteBook(1);

console.log("\n--- PROTECTED MEMBER REMOVAL ---");
removeMember(101);

// Return books
console.log("\n--- RETURN BOOKS ---");

returnBook(101, 1);
returnBook(102, 2);
returnBook(104, 4);

// Delete after returning
console.log("\n--- DELETE RETURNED BOOK ---");
deleteBook(4);

console.log("\n--- REMOVE MEMBER ---");
removeMember(104);

// Final state
console.log("\n--- FINAL BOOKS ---");
viewAllBooks();

console.log("\n--- FINAL MEMBERS ---");
viewMembers();

console.log("\n--- FINAL STATISTICS ---");
showLibraryStatistics();

console.log("\n==============================");
console.log(" PROGRAM FINISHED SUCCESSFULLY");
console.log("==============================");