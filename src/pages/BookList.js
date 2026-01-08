import React, { useEffect, useState } from "react";
import books from "../data/books"; // local books
import { useCart } from "../contexts/CartContext";
import axios from "axios";
import "../styles/BookList.css";

function BookList() {
  const { addToCart } = useCart();
  const [backendBooks, setBackendBooks] = useState([]);

  // Fetch books added via admin from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/books")
      .then((res) => {
        setBackendBooks(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Merge local books and backend books
  const allBooks = [...books, ...backendBooks];

  return (
    <div className="booklist page">
      <h1>All Books</h1>
      <div className="grid">
        {allBooks.map((b) => (
          <div className="card" key={b.id}>
            <img
              src={
                b.image
                  ? `http://localhost:5000/images/${b.image}`
                  : b.img
              }
              alt={b.title}
            />
            <h3>{b.title}</h3>
            <p>{b.price}$</p>
            <button className="btn" onClick={() => addToCart(b)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookList;
