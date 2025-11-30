import React from 'react';
import '../style/checkout.css';

function Checkout({ cart, menuItems }) {
    
    const allItems = Object.values(menuItems).flat();

    const cartItems = Object.keys(cart).map(name => {
      const item = allItems.find(i => i.name === name);
      return item ? { ...item, quantity: cart[name] } : null;
    }).filter(Boolean);

    const totalPrice = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    return (
        <div className="checkout-page">
            <h1>💳 Proceed to Checkout</h1>
            
            <div className="checkout-summary">
                <h2>Order Summary</h2>
                {cartItems.map((item, i) => (
                    <p key={i}>
                        {item.name} x {item.quantity} = ${(item.quantity * item.price).toFixed(2)}
                    </p>
                ))}
                <h3>Total: ${totalPrice.toFixed(2)}</h3>
            </div>
            
            <div className="checkout-form">
                <h2>Shipping Information</h2>
                
                <form>
                    <input type="text" placeholder="Full Name" required />
                    <input type="text" placeholder="Address Line 1" required />
                    <input type="text" placeholder="City" required />
                    <input type="text" placeholder="Zip Code" required />
                    <button type="submit" className="place-order-btn">
                        Place Order (${totalPrice.toFixed(2)})
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Checkout;