import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Cart.css';

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, b) => sum + b.price, 0);

  return (
    <div className="cart page">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>
          Cart is empty. <Link to="/books">Browse books</Link>
        </p>
      ) : (
        <div>
          <ul className="cartList">
            {cart.map((b) => (
              <li className="cartItem" key={b.id}>
                <img src={b.img} alt={b.title} />
                <div>
                  <h4>{b.title}</h4>
                  <p>{b.price}$</p>
                </div>
                <button
                  className="btn small"
                  onClick={() => removeFromCart(b.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <h3>Total: {total}$</h3>

          <div style={{ marginTop: 12 }}>
            <button className="btn" onClick={() => navigate('/order')}>
              Make Order
            </button>
            <button
              className="btn"
              style={{ marginLeft: 8 }}
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
