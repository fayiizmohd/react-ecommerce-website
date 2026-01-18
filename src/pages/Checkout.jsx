import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLocalData } from "../utils/localStorage";
import { getUserCart, setUserCart } from "../utils/cartStorage";
import { saveUserOrder } from "../utils/orderStorage";
import "../style/Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const user = getLocalData("currentUser");
  const cart = getUserCart(user.id);
  console.log(cart);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  

  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");

//   const totalAmount = cart.reduce(
//     (sum, item) => sum + item.price * item.qty,
//     0
//   );

  const placeOrder = () => {
    if (!address) {
      alert("Please enter delivery address");
      return;
    }

    const order = {
      orderId: Date.now(),
      items: cart,
      total: total,
      address,
      payment,
      status: "Placed",
      date: new Date().toLocaleString(),
    };

    saveUserOrder(user.id, order);
    setUserCart(user.id, []); // clear cart

    navigate("/orders");
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="checkout-card">
        <h5>Delivery Address</h5>
        <textarea
          rows="3"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <h5 className="mt-3">Payment Method</h5>
        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option value="COD">Cash on Delivery</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
        </select>

        <div className="checkout-summary">
          <p>Total Amount</p>
          <h4>₹{total}</h4>
        </div>

        <button className="btn btn-success w-100" onClick={placeOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;
