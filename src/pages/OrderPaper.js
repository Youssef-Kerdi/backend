import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/OrderPaper.css';

function OrderPaper() {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = sessionStorage.getItem('lastOrder');
    if (stored) setOrder(JSON.parse(stored));
  }, []);

  if (!order) {
    return (
      <div className="paper page">
        <h2>No recent order found</h2>
        <button className="btn" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="paper page">
      <h1>Order Confirmation</h1>
      <p><b>Date:</b> {new Date(order.date).toLocaleString()}</p>
      <p><b>Name:</b> {order.name}</p>
      <p><b>Contact:</b> {order.email}</p>
      <p><b>Address:</b> {order.address}</p>

      <h3>Items</h3>
      <ul>
        {order.cart.map((b) => (
          <li key={b.id}>
            {b.title} - {b.price}$
          </li>
        ))}
      </ul>

      <h3>Total: {order.total}$</h3>
      <button className="btn" onClick={() => navigate('/')}>
        Back to Home
      </button>
    </div>
  );
}

export default OrderPaper;
