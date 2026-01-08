import React, { useEffect, useState } from "react";
import books from "../data/books"; // local books
import axios from "axios";
import "../styles/Home.css";

function Home() {
  const [backendBooks, setBackendBooks] = useState([]);

  // Fetch backend books
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/books")
      .then((res) => setBackendBooks(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Combine local books with backend books
  const allBooks = [...books, ...backendBooks];

  // Featured picks (for simplicity, take first 2 books)
  const featuredBooks = allBooks.slice(0, 2);

  return (
    <div className="home page">
      <h1>Welcome to Our Online Bookstore</h1>
      <p className="quote">
        "A room without books is like a body without a soul." — Cicero
      </p>

      <section className="featured">
        <h2>Featured Picks</h2>
        <div className="featuredGrid">
          {featuredBooks.map((b) => (
            <div className="featuredCard" key={b.id}>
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
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
