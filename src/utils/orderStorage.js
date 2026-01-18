export const getUserOrders = (userId) => {
  const orders = JSON.parse(localStorage.getItem("orders")) || {};
  return orders[userId] || [];
};

export const saveUserOrder = (userId, order) => {
  const orders = JSON.parse(localStorage.getItem("orders")) || {};
  orders[userId] = [...(orders[userId] || []), order];
  localStorage.setItem("orders", JSON.stringify(orders));
};
