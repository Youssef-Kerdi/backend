import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/AdminBooks.css";

function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    description: "",
    price: "",
    stock: "",
  });
  const [file, setFile] = useState(null);
  const [editBookId, setEditBookId] = useState(null);

  // Fetch books from backend
  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // Add new book
  const handleAdd = async () => {
    try {
      const formData = new FormData();
      Object.keys(newBook).forEach((key) => formData.append(key, newBook[key]));
      if (file) formData.append("image", file);

      await axios.post("http://localhost:5000/api/books", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setNewBook({ title: "", author: "", description: "", price: "", stock: "" });
      setFile(null);
      fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  // Prepare edit
  const handleEdit = (book) => {
    setEditBookId(book.id);
    setNewBook({
      title: book.title,
      author: book.author,
      description: book.description,
      price: book.price,
      stock: book.stock,
    });
  };

  // Update book
  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      Object.keys(newBook).forEach((key) => formData.append(key, newBook[key]));
      if (file) formData.append("image", file);

      await axios.put(`http://localhost:5000/api/books/${editBookId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setEditBookId(null);
      setNewBook({ title: "", author: "", description: "", price: "", stock: "" });
      setFile(null);
      fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete book
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await axios.delete(`http://localhost:5000/api/books/${id}`);
        fetchBooks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="admin-books page">
      <h1>Admin Book Management</h1>

      <div className="form-section">
        <h2>{editBookId ? "Edit Book" : "Add New Book"}</h2>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newBook.title}
          onChange={handleChange}
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={newBook.author}
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={newBook.description}
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={newBook.price}
          onChange={handleChange}
        />
        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={newBook.stock}
          onChange={handleChange}
        />
        <input type="file" onChange={handleFileChange} />

        {editBookId ? (
          <button className="btn" onClick={handleUpdate}>
            Update Book
          </button>
        ) : (
          <button className="btn" onClick={handleAdd}>
            Add Book
          </button>
        )}
      </div>

      <table className="books-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Title</th>
            <th>Author</th>
            <th>Description</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>
                {b.image && (
                  <img
                    src={`http://localhost:5000/images/${b.image}`}
                    alt={b.title}
                    width="70"
                  />
                )}
              </td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.description}</td>
              <td>{b.price}$</td>
              <td>{b.stock}</td>
              <td>
                <button className="btn small" onClick={() => handleEdit(b)}>
                  Edit
                </button>
                <button className="btn small red" onClick={() => handleDelete(b.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminBooks;
