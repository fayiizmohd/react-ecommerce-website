import { createSlice } from '@reduxjs/toolkit'

const user = JSON.parse(localStorage.getItem("user"))

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: user || null
  },
  reducers: {
    login: (state, action) => {
      console.log(action);
      
      state.user = action.payload
      localStorage.setItem("user", JSON.stringify(action.payload))
    },
    logout: (state) => {
      state.user = null
      localStorage.removeItem("user")
    },
    register: (state, action) => {
      localStorage.setItem("user", JSON.stringify(action.payload))
      state.user = action.payload
    }
  }
})

export const { login, logout, register } = authSlice.actions
export default authSlice.reducer
