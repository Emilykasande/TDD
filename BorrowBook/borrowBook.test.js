const borrowBook = require("./borrowBook");

// 1. Borrowing a book that is available
test("borrowing a book that is available", () => {
  let books = ["Moby Dick", "1984", "Pride and Prejudice"];
  const message = borrowBook("1984", books);

  expect(message).toBe("You have borrowed '1984'.");
  expect(books).toEqual(["Moby Dick", "Pride and Prejudice"]); 
});

// 2. Trying to borrow a book that is not available
test("trying to borrow a book that is not available", () => {
  let books = ["Moby Dick", "Pride and Prejudice"];
  const message = borrowBook("The Hobbit", books);

  expect(message).toBe("Sorry, 'The Hobbit' is not available.");
  expect(books).toEqual(["Moby Dick", "Pride and Prejudice"]); 
});

// 3. Checking that the book list updates correctly after borrowing
test("book list updates correctly after borrowing", () => {
  let books = ["Moby Dick", "1984", "Pride and Prejudice"];
  borrowBook("Moby Dick", books);

  expect(books).toEqual(["1984", "Pride and Prejudice"]);
});

// 4. Borrowing a book when the list is empty
test("borrowing a book when the list is empty", () => {
  let books = [];
  const message = borrowBook("1984", books);

  expect(message).toBe("Sorry, there are no books available to borrow.");
  expect(books).toEqual([]); 
});
