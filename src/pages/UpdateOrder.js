import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const UpdateOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState({ name: "", address: "", books: "" });

  useEffect(() => {
    axios.get(`http://localhost:5000/orders/${id}`)
      .then(res => setOrder(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => setOrder({ ...order, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5000/orders/update/${id}`, order);
      navigate("/orderslist");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="update-order-container">
      <h2>Update Order</h2>
      <form onSubmit={handleUpdate}>
        <input type="text" name="name" value={order.name} onChange={handleChange} />
        <input type="text" name="address" value={order.address} onChange={handleChange} />
        <input type="text" name="books" value={order.books} onChange={handleChange} />
        <button type="submit">Update Order</button>
      </form>
    </div>
  );
};

export default UpdateOrder;
