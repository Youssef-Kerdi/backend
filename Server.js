const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Serve images folder
app.use("/images", express.static(path.join(__dirname, "images")));

// MySQL connection
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "", // your password
  database: "bookstore",
});

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "images/"),
  filename: (req, file, cb) =>
    cb(null, file.originalname + "_" + Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// ---------------- API Routes ----------------

// Get all books
app.get("/api/books", (req, res) => {
  db.query("SELECT * FROM books", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Add new book
app.post("/api/books", upload.single("image"), (req, res) => {
  const { title, author, description, price, stock } = req.body;
  const image = req.file ? req.file.filename : null;

  const q =
    "INSERT INTO books (title, author, description, price, stock, image) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(q, [title, author, description, price, stock, image], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(200).json({ message: "Book added" });
  });
});

// Update book
app.put("/api/books/:id", upload.single("image"), (req, res) => {
  const { id } = req.params;
  const { title, author, description, price, stock } = req.body;
  let imageQuery = "";
  let values = [title, author, description, price, stock];

  if (req.file) {
    imageQuery = ", image = ?";
    values.push(req.file.filename);
  }
  values.push(id);

  const q = `UPDATE books SET title = ?, author = ?, description = ?, price = ?, stock = ? ${imageQuery} WHERE id = ?`;
  db.query(q, values, (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(200).json({ message: "Book updated" });
  });
});

// Delete book
app.delete("/api/books/:id", (req, res) => {
  const { id } = req.params;
  const q = "DELETE FROM books WHERE id = ?";
  db.query(q, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(200).json({ message: "Book deleted" });
  });
});

app.post("/api/login", (req, res) => {
  let { username, password } = req.body;

  // CLEAN INPUT
  username = username.trim();
  password = password.trim();

  const q = `
    SELECT * FROM users
    WHERE LOWER(email) = LOWER(?)
       OR LOWER(name) = LOWER(?)
  `;

  db.query(q, [username, username], (err, results) => {
    if (err) return res.status(500).json({ msg: "DB error" });

    if (results.length === 0) {
      return res.status(400).json({ msg: "User not found" });
    }

    const user = results[0];

    if (password !== user.password.trim()) {
      return res.status(400).json({ msg: "Wrong password" });
    }

    res.json({
      id: user.id,
      username: user.name,
      role: user.role,
    });
  });
});

app.post("/api/signup", (req, res) => {
  const { name, email, password } = req.body;

  // Check if user already exists
  const checkQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkQuery, [email], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length > 0)
      return res.status(400).json({ msg: "Email already registered" });

    // Insert new user
    const insertQuery =
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(insertQuery, [name, email, password], (err) => {
      if (err) return res.status(500).json(err);
      return res.status(200).json({ msg: "User registered successfully" });
    });
  });
});

 

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
