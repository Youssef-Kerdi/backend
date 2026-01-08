import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const userId = 1; // Replace with logged-in user
  const navigate = useNavigate();

  const handleCheckout = async () => {
    const cartRes = await axios.get(`http://localhost:5000/cart/${userId}`);
    const items = cartRes.data.map(i => ({ book_id: i.id, quantity: i.quantity, price: i.price }));
    const total = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

    await axios.post("http://localhost:5000/orders", { user_id: userId, total, items });
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>
      <button onClick={handleCheckout}>Place Order</button>
    </div>
  );
}