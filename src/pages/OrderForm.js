import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import '../styles/OrderForm.css';

function OrderForm() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const order = {
      ...form,
      cart,
      total: cart.reduce((sum, b) => sum + b.price, 0),
      date: new Date().toISOString()
    };
    sessionStorage.setItem('lastOrder', JSON.stringify(order));
    clearCart();
    navigate('/order-paper');
  };

  return (
    <div className="orderform page">
      <h1>Confirm your order</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Email or phone</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Address</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <button className="btn" type="submit">
          Confirm Order
        </button>
      </form>
    </div>
  );
}

export default OrderForm;
