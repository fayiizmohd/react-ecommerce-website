import { Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Dashboard from "./pages/Dasboard"
import ProtectedRoute from "./components/ProtectedRoute"
import Register from "./pages/Register"
import AddProduct from "./pages/AddProduct"
import EditProduct from "./pages/EditProduct"
import AdminRoute from "./components/AdminRoute"
import Navbar from "./components/Navbar"
import Cart from "./pages/Cart"
import ProductDetails from "./pages/ProductDetails"
import Footer from "./components/Footer"
import MainLayout from "./layouts/MainLayout"
import Home from "./pages/Home"
import Orders from "./pages/Orders"
import Checkout from "./pages/Checkout"

function App() {
  const user = JSON.parse(localStorage.getItem("user"))
  return (<>
    <Routes>
      <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />

        {/* <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} /> */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/product/:id" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
      </Route>

      {/* Routes WITHOUT Navbar & Footer */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />


      <Route
        path="/add-product"
        element={
          <AdminRoute>
            <AddProduct />
          </AdminRoute>
        }
      />
      <Route
        path="/product/:id"
        element={
          <ProtectedRoute>
            <ProductDetails />
          </ProtectedRoute>
        }
      />


      <Route
        path="/edit-product/:id"
        element={
          <AdminRoute>
            <EditProduct />
          </AdminRoute>
        }
      />

    </Routes>
  </>
  )
}
export default App
