// server.js
const express = require("express");
const app = express();

app.use(express.json());

// ✅ Dummy data
const books = [
  { id: 1, title: "Harry Potter", author: "J.K. Rowling" },
  { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien" },
  { id: 3, title: "1984", author: "George Orwell" }
];

// ✅ Route for homepage
app.get("/", (req, res) => {
  res.send("✅ Welcome to the Library API! Try visiting /books");
});

// ✅ Route to get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// ✅ Start the server
app.listen(3000, () => {
  console.log("📚 Library API running on http://localhost:3000");
});
