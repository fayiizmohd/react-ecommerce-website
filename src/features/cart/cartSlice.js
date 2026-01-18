// import { createSlice } from "@reduxjs/toolkit"
// import { getUserCart } from "../../utils/cartStorage";  

// const cartItems = JSON.parse(localStorage.getItem("cart")) || []

// const cartSlice = createSlice({
//   name: "cart",
//   initialState: cartItems,
//   reducers: {
//     addToCart: (state, action) => {
//       // state.cartItems=getUserCart(userId);
//       const userId = JSON.parse(localStorage.getItem("currentUser")).id;
//       state.cartItems=getUserCart(userId);
//       const item = state.find(i => i.id === action.payload.id)
//       if (item) {
//         item.quantity += 1
//       } else {
//         state.push({ ...action.payload, quantity: 1 })
//       }
//       localStorage.setItem(`cart_${userId}`, JSON.stringify(state))
//     },

//     removeFromCart: (state, action) => {
//       const userId = JSON.parse(localStorage.getItem("currentUser")).id;
//       const updated = state.filter(i => i.id !== action.payload)
//       localStorage.setItem(`cart_${userId}`, JSON.stringify(updated))
//       return updated
//     },

//     increaseQty: (state, action) => {
//       console.log(action.payload);
//       console.log(state);
      
//       const userId = JSON.parse(localStorage.getItem("currentUser")).id;
//       const item = state.find(i => i.id === action.payload)
//       console.log(item);
      
//       item.quantity += 1
//       localStorage.setItem(`cart_${userId}`, JSON.stringify(state))
//     },

//     decreaseQty: (state, action) => {
//       const userId = JSON.parse(localStorage.getItem("currentUser")).id;
//       const item = state.find(i => i.id === action.payload)
//       if (item.quantity > 1) item.quantity -= 1
//       localStorage.setItem(`cart_${userId}`, JSON.stringify(state))
//     },

//     clearCart: () => {
//       const userId = JSON.parse(localStorage.getItem("currentUser")).id;
//       localStorage.removeItem(`cart_${userId}`)
//       return []
//     }
//   }
// })

// export const {
//   addToCart,
//   removeFromCart,
//   increaseQty,
//   decreaseQty,
//   clearCart
// } = cartSlice.actions

// export default cartSlice.reducer

import { createSlice } from "@reduxjs/toolkit";
import { getUserCart, setUserCart } from "../../utils/cartStorage";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    // LOAD CART BY USER ID
    loadUserCart: (state, action) => {
      const userId = action.payload;
      console.log(userId);
      
      state.cartItems = getUserCart(userId);
      console.log(state.cartItems);
      
    },

    // ADD ITEM
    addToCart: (state, action) => {
      const { userId, product } = action.payload;
      console.log(action.payload);
      

      const item = state.cartItems.find(
        (i) => i.id === product.id
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.cartItems.push({
          ...product,
          quantity: 1,
        });
      }

      setUserCart(userId, state.cartItems);
    },

    // REMOVE ITEM
    removeFromCart: (state, action) => {
      const { userId, productId } = action.payload;
const updated = state.cartItems.filter(i => i.id !== action.payload)
      localStorage.setItem(`cart_${userId}`, JSON.stringify(updated))
      state.cartItems = state.cartItems.filter(
        (i) => i.id !== productId
      );

      setUserCart(userId, state.cartItems);
    },

    // INCREASE QTY
//     increaseQty: (state, action) => {
//       const { userId, productId } = action.payload;
// console.log(state.cartItems);

//       const item = state.cartItems.find(
//         (i) => Number(i.id) === Number(productId)
//       );
// console.log(item);

//       if (item) {
//         state.cartItems = state.cartItems.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
//         // item.quantity += 1;
//       }
//       setUserCart(userId, state.cartItems);
//     },
increaseQty: (state, action) => {
  const { userId, productId } = action.payload;

  state.cartItems = state.cartItems.map((item) =>
    Number(item.id) === Number(productId)
      ? { ...item, quantity: item.quantity + 1 }
      : item
  );

  setUserCart(userId, state.cartItems);
},


    // DECREASE QTY
    decreaseQty: (state, action) => {
      const { userId, productId } = action.payload;

      const item = state.cartItems.find(
        (i) => i.id === productId
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      setUserCart(userId, state.cartItems);
    },

    // CLEAR CART
    clearCart: (state, action) => {
      const userId = action.payload;
      state.cartItems = [];
      localStorage.removeItem(`cart_${userId}`);
    },
  },
});

export const {
  loadUserCart,
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
