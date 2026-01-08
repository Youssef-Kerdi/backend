import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function OrdersList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/orders")
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/orders/${id}`);
    setOrders(orders.filter(o => o.id !== id));
  };

  return (
    <div>
      {orders.map(order => (
        <div key={order.id}>
          <p>{order.name}</p>
          <p>{order.address}</p>
          <p>{order.books}</p>
          <Link to={`/orders/update/${order.id}`}>Update</Link>
          <button onClick={() => handleDelete(order.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default OrdersList;
