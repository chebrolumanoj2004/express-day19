const express = require("express");
const app = express();

const PORT = 4000;

app.use(express.json());

/* Middleware Logger */
app.use((req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`[${req.method}] ${req.url} - ${time}`);
  next();
});

/* Sample Books Data */
let books = [
  { id: 1, title: "1984", author: "Orwell" },
  { id: 2, title: "The Alchemist", author: "Coelho" }
];

/* Home Route */
app.get("/", (req, res) => {
  res.send("Welcome to Express Server");
});

/* Status Route */
app.get("/status", (req, res) => {
  res.json({
    server: "running",
    uptime: "OK"
  });
});

/* Products Route */
app.get("/products", (req, res) => {
  const name = req.query.name;

  if (name) {
    res.send(`Searching for product: ${name}`);
  } else {
    res.send("Please provide a product name");
  }
});

/* GET all books */
app.get("/books", (req, res) => {
  res.json(books);
});

/* POST add new book */
app.post("/books", (req, res) => {

  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      message: "Title and Author required"
    });
  }

  const newBook = {
    id: books.length + 1,
    title,
    author
  };

  books.push(newBook);

  res.json(newBook);
});

/* PUT update book */
app.put("/books/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;

  res.json(book);
});

/* DELETE book */
app.delete("/books/:id", (req, res) => {

  const id = parseInt(req.params.id);

  books = books.filter(b => b.id !== id);

  res.json({
    message: "Book deleted"
  });

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});