import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../contexts/CartContext";
import "../styles/styles.css";

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get("http://localhost:5000/books").then((res) => setBooks(res.data));
  }, []);

  return (
    <div className="books-container">
      {books.map((book) => (
        <div key={book.id} className="book-card">
          <img src={`http://localhost:5000/images/${book.image}`} alt={book.title} />
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <p>${book.price}</p>
          <button onClick={() => addToCart(book)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default BooksPage;
