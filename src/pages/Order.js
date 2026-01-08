import React, { useState, useEffect } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    axios.get(`http://localhost:5000/orders/${userId}`)
      .then(res => setOrders(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Your Orders</h1>
      {orders.length === 0 && <p>No orders found</p>}
      {orders.map(order => (
        <div key={order.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p>Order ID: {order.id}</p>
          <p>Status: {order.status}</p>
          <p>Total: ${order.total}</p>
          <div>
            {JSON.parse(order.items).map(item => (
              <p key={item.bookId}>{item.bookId}: {item.quantity} x ${item.price}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
