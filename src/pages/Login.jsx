// import { useDispatch } from "react-redux"
// import { login } from "../features/auth/authSlice"
// import { useNavigate } from "react-router-dom"
// import { useState } from "react"

// const Login = () => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const [error, setError] = useState("")

//   const handleSubmit = (e) => {
//     e.preventDefault()

//     const email = e.target.email.value
//     const password = e.target.password.value

//     const users = JSON.parse(localStorage.getItem("users")) || []

//     const user = users.find(
//       u => u.email === email && u.password === password
//     )

//     if (!user) {
//       setError("Invalid credentials")
//       return
//     }

//     dispatch(
//       login({
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         token: "fake-jwt"
//       })
//     )

//     navigate("/dashboard")
//   }

//   return (
//     <div className="container mt-5">
//       <h2>Login</h2>
//       {error && <p className="text-danger">{error}</p>}
//       <form onSubmit={handleSubmit}>
//         <input name="email" type="email" className="form-control mb-2" required />
//         <input name="password" type="password" className="form-control mb-3" required />
//         <button className="btn btn-success w-100">Login</button>
//       </form>
//     </div>
//   )
// }

// export default Login

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux"
import { login } from "../features/auth/authSlice"
import { useNavigate } from "react-router-dom"
import "../style/Login.css";
import { setLocalData, getLocalData } from "../utils/localStorage";
import { loadUserCart } from "../features/cart/cartSlice";
// import { getUserCart, setUserCart } from "../utils/cartStorage";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [error, setError] = useState("")
  
  



  const handleSubmit = (e) => {
    e.preventDefault()


    const users = JSON.parse(localStorage.getItem("users")) || []

    const user = users.find(
      u => u.email === email && u.password === password
    )
    const loggedUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
    setLocalData("currentUser", loggedUser);

    if (!user) {
      setError("Invalid credentials")
      return
    }

    dispatch(
      login({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: Date.now().toString()
      })
    )

    dispatch(loadUserCart(user.id));

    navigate("/dashboard")
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <Link to="/" className="close-btn-link">
          <button className="close-btn">✕</button>
        </Link>

        <h2 className="brand">
          Shop<span>Ease</span>
        </h2>
        <p className="subtitle">Welcome to the ShopEase squad!</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Log In
          </button>
        </form>

        <p className="signup-text">
          Didn't have an account? <Link to="/register">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
