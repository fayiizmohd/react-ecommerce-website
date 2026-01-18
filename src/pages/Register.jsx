// import { useDispatch } from "react-redux"
// import { register } from "../features/auth/authSlice"
// import { useNavigate } from "react-router-dom"
// import { useState } from "react"

// const Register = () => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const [error, setError] = useState("")

//   const handleSubmit = (e) => {
//     e.preventDefault()

//     const name = e.target.name.value
//     const email = e.target.email.value
//     const password = e.target.password.value
//     const role = e.target.role.value

//     if (password.length < 6) {
//       setError("Password must be at least 6 characters")
//       return
//     }

//     const users = JSON.parse(localStorage.getItem("users")) || []

//     const userExists = users.find(u => u.email === email)
//     if (userExists) {
//       setError("User already exists")
//       return
//     }

//     const newUser = { name, email, password, role }

//     users.push(newUser)
//     localStorage.setItem("users", JSON.stringify(users))

//     dispatch(register({ name, email, role, token: "fake-jwt" }))
//     navigate("/login")
//   }

//   return (
//     <div className="container mt-5">
//       <h2>Register</h2>
//       {error && <p className="text-danger">{error}</p>}
//       <form onSubmit={handleSubmit}>
//         <input name="name" className="form-control mb-2" required />
//         <input name="email" type="email" className="form-control mb-2" required />
//         <input name="password" type="password" className="form-control mb-2" required />

//         <select name="role" className="form-control mb-3">
//           <option value="user">User</option>
//           <option value="admin">Admin</option>
//         </select>

//         <button className="btn btn-primary w-100">Register</button>
//       </form>
//     </div>
//   )
// }

// export default Register

import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../style/Register.css";
import { useDispatch } from "react-redux"
import { register } from "../features/auth/authSlice"
import { useNavigate } from "react-router-dom"

function Register() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState("")
  // const [id,setId]=useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user")

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    const users = JSON.parse(localStorage.getItem("users")) || []

    const userExists = users.find(u => u.email === email)
    if (userExists) {
      setError("User already exists")
      return
    }

    const newUser = {id:Date.now().toString(), name, email, password, role }

    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))

    dispatch(register({ name, email, role, token: "fake-jwt" }))
    navigate("/login")
    console.log({ name, email, password });
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <button className="close-btn">✕</button>

        <h2 className="brand">
          Shop<span>Ease</span>
        </h2>
        <p className="subtitle">Create your ShopEase account</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="role-select"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="register-btn">
            Sign Up
          </button>
        </form>

        <p className="login-text">
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
