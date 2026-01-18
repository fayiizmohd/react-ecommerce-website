import { getLocalData, setLocalData } from "./localStorage";

export const getCartKey = (userId) => `cart_${userId}`;

export const getUserCart = (userId) => {
  return getLocalData(getCartKey(userId)) || [];
};

export const setUserCart = (userId, cart) => {
  setLocalData(getCartKey(userId), cart);
};

export const clearUserCart = (userId) => {
  localStorage.removeItem(getCartKey(userId));
};
