import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuid } from 'uuid'



const products = JSON.parse(localStorage.getItem("products")) || []

const productSlice = createSlice({
  name: 'products',
  initialState: products,
  reducers: {
    addProduct: (state, action) => {
      state.push({ id: uuid(), ...action.payload })
      localStorage.setItem("products", JSON.stringify(state))
    },
    updateProduct: (state, action) => {
      const index = state.findIndex(p => p.id === action.payload.id)
      state[index] = action.payload
      localStorage.setItem("products", JSON.stringify(state))
    },
    deleteProduct: (state, action) => {
      const newState = state.filter(p => p.id !== action.payload)
      localStorage.setItem("products", JSON.stringify(newState))
      return newState
    }
  }
})

export const { addProduct, updateProduct, deleteProduct } = productSlice.actions
export default productSlice.reducer
