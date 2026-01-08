import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import BookList from "./pages/BookList";
import Cart from "./pages/Cart";
import OrderForm from "./pages/OrderForm";
import OrderPaper from "./pages/OrderPaper";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import SignupForm from "./pages/SignupForm";
import AdminBooks from "./pages/AdminBooks";

import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";

// Protect AdminBooks route
function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user || user.role !== "admin") {
    return <div style={{ padding: 20 }}>Access Denied. Admins only.</div>;
  }
  return children;
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <NavBar />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route index element={<Home />} />
                <Route path="/" element={<Home />} />
                <Route path="/books" element={<BookList />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/order" element={<OrderForm />} />
                <Route path="/order-paper" element={<OrderPaper />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignupForm />} />

                {/* AdminBooks route protected */}
                <Route
                  path="/admin-books"
                  element={
                    <AdminRoute>
                      <AdminBooks />
                    </AdminRoute>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
