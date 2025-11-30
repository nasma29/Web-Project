import React from "react";
import "../style/cart.css";
import { useNavigate } from "react-router-dom";

function Cart({ cart, menuItems }) {
  const allItems = Object.values(menuItems).flat();
  const navigate = useNavigate();
  const cartItems = Object.keys(cart).map(name => {
    const item = allItems.find(i => i.name === name);
    return item ? { ...item, quantity: cart[name] } : null;
  }).filter(Boolean);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>🛒 Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item, i) => (
            <div className="cart-card" key={i}>
              <img src={item.img} alt={item.name} />
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>{item.quantity} × ${item.price.toFixed(2)}</p>
                <p>Subtotal: ${(item.quantity * item.price).toFixed(2)}</p>
              </div>
            </div>
          ))}

          <h2>Total: ${totalPrice.toFixed(2)}</h2>
          <button className="checkout-btn" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}

export default Cart;
