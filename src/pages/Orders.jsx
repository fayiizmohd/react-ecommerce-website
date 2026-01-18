import React, { useEffect, useState } from "react";
import { getLocalData } from "../utils/localStorage";
import { getUserOrders } from "../utils/orderStorage";
import "../style/Orders.css";

function Orders() {
  const user = getLocalData("currentUser");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(getUserOrders(user.id));
  }, [user.id]);

  if (orders.length === 0) {
    return <h4 className="text-center mt-5">No orders yet 📦</h4>;
  }

  return (
    <div className="orders-container">
      <h2>Your Orders</h2>

      {orders.map((order) => (
        <div className="order-card" key={order.orderId}>
          <div className="order-header">
            <span>Order #{order.orderId}</span>
            <span className="status">{order.status}</span>
          </div>

          {order.items.map((item) => (
            <div className="order-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <p>{item.name}</p>
                <small>
                  ₹{item.price} × {item.quantity}
                </small>
              </div>
            </div>
          ))}

          <div className="order-footer">
            <strong>Total: ₹{order.total}</strong>
            <small>{order.date}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
