import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, setCart } = useContext(CartContext);

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          <ul className="list-group">
            {cart.map((item, i) => (
              <li
                key={i}
                className="list-group-item d-flex justify-content-between"
              >
                {item.name} — ₹{item.price}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeItem(i)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <h4 className="mt-3">Total: ₹{total}</h4>
        </>
      )}
    </div>
  );
}

export default Cart;
