import React from "react";
import { Link } from "react-router-dom";
import "../styles/NavBar.css";
import { useAuth } from "../contexts/AuthContext";
import Logo from "../assets/logo.png";

function NavBar() {
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={Logo} alt="Bookstore Logo" className="nav-logo" />
        <h2 className="nav-title">Online Bookstore</h2>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/books">Books</Link></li>
        <li><Link to="/cart">Cart</Link></li>
        <li><Link to="/order">Order</Link></li>

        {/* Show AdminBooks link only for admin */}
        {user?.role === "admin" && (
          <li><Link to="/admin-books">Admin Books</Link></li>
        )}

        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login">{user ? "Logout" : "Login"}</Link></li>
      </ul>
    </nav>
  );
}

export default NavBar;
