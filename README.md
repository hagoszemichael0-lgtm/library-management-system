# Library Management System

A console-based library management system built with Vanilla JavaScript and Node.js.

## Features

### Book Management
- View all books
- Add new books
- Search books by ID, title, author, or category
- Update book information
- Delete books only when all copies are returned

### Member Management
- View registered members
- Register new members
- Search members by ID, name, or email
- Update member information
- Remove members only when they have no borrowed books

### Borrowing Management
- Borrow available books
- Prevent the same member from borrowing the same book twice
- Return borrowed books
- Automatically update available copies

### Reports
- Total book titles
- Total physical copies
- Available copies
- Registered members
- Active borrowed books
- Books published after a selected year
- Unavailable books
- Members with active borrows
- Books grouped by category
- Most borrowed category among active loans

## Project Structure

```text
library-management-system
├── data
│   ├── books.js
│   └── members.js
├── services
│   ├── bookService.js
│   ├── memberService.js
│   ├── borrowService.js
│   └── reportService.js
├── utils
│   └── validator.js
├── app.js
├── package.json
└── README.md